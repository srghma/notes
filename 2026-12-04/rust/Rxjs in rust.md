Here is a side-by-side look at Vec<Rc<dyn Observer>> versus Channels / broadcast queues, Pull / event buffers, and Signals in Rust—each implemented for the same simple scenario: a counter that notifies listeners when its value changes. (These examples use only the Rust standard library so you can compile and run each one directly.)
1. Vec<Rc<dyn Observer>> (OOP Push Callbacks)
How it works: The subject stores trait-object pointers (Rc<dyn Observer>) and calls a method on each one synchronously when state changes.
Trade-offs: Feels familiar from OOP, but requires Rc (and usually RefCell for mutable observer state), risks Rc reference cycles if an observer holds an Rc back to the subject, locks the subject's borrow while callbacks run, and can panic on re-entrant RefCell borrows if a callback mutates the subject or observer mid-notification.
use std::cell::RefCell;
use std::rc::Rc;

trait Observer {
    fn on_change(&self, new_val: i32);
}

struct Logger {
    history: RefCell<Vec<i32>>,
}

impl Observer for Logger {
    fn on_change(&self, new_val: i32) {
        self.history.borrow_mut().push(new_val);
    }
}

struct Counter {
    val: i32,
    observers: Vec<Rc<dyn Observer>>,
}

impl Counter {
    fn new() -> Self {
        Self { val: 0, observers: Vec::new() }
    }

    fn subscribe(&mut self, obs: Rc<dyn Observer>) {
        self.observers.push(obs);
    }

    fn set(&mut self, next: i32) {
        self.val = next;
        // Clone the Vec of Rcs so notification doesn't hold a borrow on `self.observers`
        let targets = self.observers.clone();
        for obs in targets {
            obs.on_change(self.val);
        }
    }
}

fn main() {
    let mut counter = Counter::new();
    let logger = Rc::new(Logger { history: RefCell::new(Vec::new()) });

    counter.subscribe(Rc::clone(&logger) as Rc<dyn Observer>);
    counter.set(1);
    counter.set(2);

    println!("Push observer history: {:?}", logger.history.borrow());
}

2. Channels / Broadcast Queues (Message Passing)
How it works: Instead of calling functions on registered objects, the publisher sends messages into channels held by subscribers. (Below uses std::sync::mpsc with multiple subscriber senders; in async/multi-subscriber code, crates like tokio::sync::broadcast or crossbeam-channel are common.)
Trade-offs: Decouples producer and consumer borrows completely—no synchronous callback re-entrancy into the publisher, no Rc cycles, and works naturally across threads. The trade-off is asynchronous/decoupled delivery rather than synchronous in-place callbacks, plus message cloning/allocation if payloads aren't Copy.
use std::sync::mpsc::{self, Sender};

struct Counter {
    val: i32,
    subscribers: Vec<Sender<i32>>,
}

impl Counter {
    fn new() -> Self {
        Self { val: 0, subscribers: Vec::new() }
    }

    fn subscribe(&mut self) -> mpsc::Receiver<i32> {
        let (tx, rx) = mpsc::channel();
        self.subscribers.push(tx);
        rx
    }

    fn set(&mut self, next: i32) {
        self.val = next;
        // Drop disconnected subscribers automatically
        self.subscribers.retain(|tx| tx.send(self.val).is_ok());
    }
}

fn main() {
    let mut counter = Counter::new();
    let rx = counter.subscribe();

    counter.set(10);
    counter.set(20);

    let received: Vec<i32> = rx.try_iter().collect();
    println!("Channel received: {:?}", received);
}

3. Pull / Event Buffers (Deferred / Polled Events)
How it works: Mutating the subject appends events to an internal buffer (or lets consumers poll current state/events later) instead of invoking arbitrary callbacks immediately.
Trade-offs: Eliminates re-entrant callback borrow conflicts during set(), keeps execution deterministic, and avoids callback trait objects. The trade-off is that listeners don't react automatically until drained/polled.
#[derive(Debug, Clone, PartialEq)]
enum Event {
    Changed { old: i32, new: i32 },
}

struct Counter {
    val: i32,
    events: Vec<Event>,
}

impl Counter {
    fn new() -> Self {
        Self { val: 0, events: Vec::new() }
    }

    fn set(&mut self, next: i32) {
        let old = self.val;
        self.val = next;
        self.events.push(Event::Changed { old, new: next });
    }

    // Consumers pull/drain events when ready, with no active borrow on `self.events`
    fn take_events(&mut self) -> Vec<Event> {
        std::mem::take(&mut self.events)
    }
}

fn main() {
    let mut counter = Counter::new();
    counter.set(5);
    counter.set(8);

    let events = counter.take_events();
    println!("Pulled events: {:?}", events);
}

4. Signals (Reactive State + Dependent Computations)
How it works: State lives in a signal cell (Signal<T>), and derived values or effects subscribe/re-evaluate based on that signal rather than manually wiring Observer trait objects. (Real UI/reactive frameworks like Leptos or Dioxus track dependencies automatically; below is a minimal single-threaded signal + effect sketch to show the mechanics.)
Trade-offs: Cleanly models reactive state and derived values without manual observer lists or OOP interfaces. The trade-off is extra indirection/bookkeeping (Rc/RefCell or framework runtime) and care needed to avoid dependency loops.
use std::cell::RefCell;
use std::rc::Rc;

struct Inner<T> {
    value: T,
    listeners: Vec<Box<dyn Fn(&T)>>,
}

#[derive(Clone)]
struct Signal<T: 'static> {
    inner: Rc<RefCell<Inner<T>>>,
}

impl<T: 'static> Signal<T> {
    fn new(initial: T) -> Self {
        Self {
            inner: Rc::new(RefCell::new(Inner {
                value: initial,
                listeners: Vec::new(),
            })),
        }
    }

    fn set(&self, next: T) {
        let mut guard = self.inner.borrow_mut();
        guard.value = next;
        // Run listeners while borrowing `guard.value` immutably
        let value_ref = &guard.value;
        for cb in &guard.listeners {
            cb(value_ref);
        }
    }

    fn effect<F>(&self, f: F)
    where
        F: Fn(&T) + 'static,
    {
        let mut guard = self.inner.borrow_mut();
        f(&guard.value); // Run immediately on initial value, like reactive effects
        guard.listeners.push(Box::new(f));
    }
}

fn main() {
    let count = Signal::new(0);
    let doubled_log = Rc::new(RefCell::new(Vec::new()));

    {
        let log = Rc::clone(&doubled_log);
        count.effect(move |&v| {
            log.borrow_mut().push(v * 2);
        });
    }

    count.set(3);
    count.set(4);

    println!("Signal doubled history: {:?}", doubled_log.borrow());
}

Quick Comparison
| Approach | How Updates Flow | Borrow / Cycle Risk | Best Fit |
|---|---|---|---|
| Vec<Rc<dyn Observer>> | Push callback on trait object | High (Rc cycles, re-entrant RefCell panics) | Illustrating OOP friction in Rust |
| Channels / broadcast queues | Push message to queue/channel | Low (decoupled ownership/lifetimes) | Multi-threaded, async, or decoupled pub-sub |
| Pull / event buffers | Record events; consumer drains/polls | Very low (no mid-mutation callbacks) | Game loops, state machines, batch/audit logs |
| Signals | Reactive state updates dependents | Moderate (depends on runtime/graph design) | UI state and derived reactive values |
