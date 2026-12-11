```
use std::sync::atomic::{AtomicUsize, Ordering};
use std::thread;

fn main() {
    let counter = AtomicUsize::new(0);

    thread::scope(|s| {
        s.spawn(|| {
            for _ in 0..100_000 {
                counter.fetch_add(1, Ordering::Relaxed);
            }
        });
        s.spawn(|| {
            for _ in 0..100_000 {
                counter.fetch_add(1, Ordering::Relaxed);
            }
        });
    }); // All scoped threads are guaranteed to join right here

    println!("Final counter: {}", counter.load(Ordering::Acquire));
}
```

```
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

#define ITERATIONS 100000

static void *worker(void *arg) {
    atomic_size_t *counter = (atomic_size_t *)arg;

    for (size_t i = 0; i < ITERATIONS; i++) {
        atomic_fetch_add_explicit(counter, 1, memory_order_relaxed);
    }

    return NULL;
}

int main(void) {
    // Змінна лежить на стеку main (як і в прикладі на Rust)
    atomic_size_t counter = 0;

    pthread_t t1, t2;

    if (pthread_create(&t1, NULL, worker, &counter) != 0) {
        perror("pthread_create t1");
        return 1;
    }
    if (pthread_create(&t2, NULL, worker, &counter) != 0) {
        perror("pthread_create t2");
        return 1;
    }

    // Аналог завершення області thread::scope: чекаємо обидва потоки,
    // поки змінна counter на стеку main ще існує.
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    size_t final_value = atomic_load_explicit(&counter, memory_order_acquire);
    printf("Final counter: %zu\n", final_value);

    return 0;
}
```

Та
```
use std::ptr;
use std::sync::atomic::{AtomicUsize, Ordering};

#[repr(C)]
struct SharedData {
    counter: AtomicUsize,
}

fn main() {
    let size = std::mem::size_of::<SharedData>();

    unsafe {
        // 1. Allocate anonymous shared memory
        let addr = libc::mmap(
            ptr::null_mut(),
            size,
            libc::PROT_READ | libc::PROT_WRITE,
            libc::MAP_SHARED | libc::MAP_ANONYMOUS,
            -1,
            0,
        );

        if addr == libc::MAP_FAILED {
            panic!("mmap failed: {}", std::io::Error::last_os_error());
        }

        // 2. Initialize the struct in shared memory
        let shared_ptr = addr as *mut SharedData;
        shared_ptr.write(SharedData {
            counter: AtomicUsize::new(0),
        });

        // 3. Fork a child process
        let pid = libc::fork();
        if pid < 0 {
            panic!("fork failed: {}", std::io::Error::last_os_error());
        }

        // Create a shared reference (&SharedData) valid in both processes
        let shared: &SharedData = &*shared_ptr;

        // Both parent and child run this loop concurrently
        for _ in 0..100_000 {
            shared.counter.fetch_add(1, Ordering::Relaxed);
        }

        if pid == 0 {
            // Child exits immediately so it doesn't run cleanup twice
            libc::_exit(0);
        } else {
            // Parent waits for child to finish
            let mut status = 0;
            libc::waitpid(pid, &mut status, 0);

            println!(
                "Final counter: {} (Expected: 200000)",
                shared.counter.load(Ordering::Acquire)
            );

            // 4. Cleanup
            libc::munmap(addr, size);
        }
    }
}

```

```
#include <stdatomic.h>
#include <stdio.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

#define ITERATIONS 100000

static void worker(atomic_size_t *counter) {
    for (size_t i = 0; i < ITERATIONS; i++) {
        atomic_fetch_add_explicit(counter, 1, memory_order_relaxed);
    }
}

int main(void) {
    // Виділяємо сторінку спільної пам'яті, яку бачитимуть і батько, і діти
    atomic_size_t *counter = mmap(
        NULL,
        sizeof(atomic_size_t),
        PROT_READ | PROT_WRITE,
        MAP_SHARED | MAP_ANONYMOUS,
        -1,
        0
    );
    if (counter == MAP_FAILED) {
        perror("mmap");
        return 1;
    }

    atomic_init(counter, 0);

    pid_t p1 = fork();
    if (p1 < 0) {
        perror("fork p1");
        return 1;
    }
    if (p1 == 0) {
        worker(counter);
        _exit(0);
    }

    pid_t p2 = fork();
    if (p2 < 0) {
        perror("fork p2");
        return 1;
    }
    if (p2 == 0) {
        worker(counter);
        _exit(0);
    }

    // Чекаємо завершення обох дочірніх процесів
    int status = 0;
    waitpid(p1, &status, 0);
    waitpid(p2, &status, 0);

    size_t final_value = atomic_load_explicit(counter, memory_order_acquire);
    printf("Final counter: %zu\n", final_value);

    munmap(counter, sizeof(atomic_size_t));
    return 0;
}
```


Як ці два підхіда написати на sel4


У seL4 немає звичних для Linux концепцій process, fork(), mmap(..., MAP_SHARED) чи вбудованого в ядро pthread_create. seL4 — це мікроядро з моделлю спроможностей (capabilities / CSpace) і явним керуванням пам'яттю через VSpace та Untyped пам'ять.
Обидва ваші сценарії на seL4 зводяться до керування TCB (Thread Control Block), VSpace (адресним простором) та Endpoint / Notification (для синхронізації/очікування завершення), причому спосіб виділення та мапінгу пам'яті і є різницею між «потоками в одному адресному просторі» та «окремими адресними просторами зі спільною сторінкою».
Ключові відмінності моделі seL4 від Linux
 * Немає fork() і mmap() у ядрі: Пам'ять береться з Untyped (нерозміченої фізичної пам'яті), перетворюється через seL4_Untyped_Retype на seL4_FrameObject (або seL4_TCB, seL4_Endpoint, seL4_Notification тощо) і явно мапиться в потрібний VSpace через seL4_ARM_Page_Map / seL4_X86_Page_Map (архітектурно-залежні виклики або обгортки libsel4vka / libsel4vspace / seL4 runtime).
 * Немає pthread_join() або waitpid() у ядрі: Ядро не знає про «батьківсько-дочірні» процеси чи потоки. Щоб дочекатися завершення воркера, використовують Notification (або Endpoint): воркер сигналізує (seL4_Signal), а головний потік чекає (seL4_Wait).
 * Стек для нового потоку виділяє сам користувацький код (або рантайм): Потрібно виділити пам'ять під стек воркера, замапити її у VSpace і задати початковий sp (stack pointer) та rip/pc (entry point) через seL4_TCB_WriteRegisters.
Підхід 1: Два потоки в одному адресному просторі (аналог pthreads)
Тут обидва TCB (t1, t2) прив'язані до того самого VSpace, що й головний потік. Завдяки цьому:
 * counter (наприклад, atomic_size_t) лежить у пам'яті, доступній у цьому VSpace (у простішому випадку на стеку головного потоку або у виділеному фреймі, замапленому в цей VSpace), і обидва потоки звертаються до нього за тією самою віртуальною адресою з правами RW.
 * Кожен потік має свій окремий стек (свою ділянку пам'яті, замаплену в той самий VSpace, і свій SP у регістрах TCB).
Схематично послідовність у користувацькому коді seL4 виглядає так:
#include <sel4/sel4.h>
#include <stdatomic.h>
#include <stddef.h>

#define ITERATIONS 100000U

typedef struct {
    atomic_size_t *counter;
    seL4_CPtr done_notif;   // Notification cap для сигналу про завершення
    seL4_Word done_badge;   // Унікальний біт/мітка для цього потоку
} worker_args_t;

/* Точка входу воркера (налаштовується через seL4_TCB_WriteRegisters) */
static void worker_entry(seL4_Word arg0, seL4_Word arg1) {
    (void)arg1;
    worker_args_t *args = (worker_args_t *)(uintptr_t)arg0;

    for (size_t i = 0; i < ITERATIONS; i++) {
        atomic_fetch_add_explicit(args->counter, 1, memory_order_relaxed);
    }

    /* Повідомляємо головний потік про завершення (аналог pthread_join) */
    seL4_Signal(args->done_notif);

    /* У seL4 потік не може просто "впасти" з функції без зупинки */
    seL4_TCB_Suspend(seL4_CapInitThreadTCB);
    for (;;) {}
}

void run_threads_in_same_vspace(
    seL4_CPtr root_vspace,
    seL4_CPtr tcb1, void *stack1_top,
    seL4_CPtr tcb2, void *stack2_top,
    seL4_CPtr done_notif,
    seL4_CPtr fault_ep
) {
    /* counter у спільному VSpace (наприклад, на стеку потоку або статичний/замаплений) */
    atomic_size_t counter = 0;

    worker_args_t args1 = { .counter = &counter, .done_notif = done_notif, .done_badge = 1 };
    worker_args_t args2 = { .counter = &counter, .done_notif = done_notif, .done_badge = 2 };

    /* 1. Прив'язуємо обидва TCB до ОДНОГО VSpace (спільний адресний простір) */
    seL4_TCB_SetSpace(tcb1, fault_ep, seL4_CapInitThreadCNode, seL4_NilData,
                      root_vspace, seL4_NilData);
    seL4_TCB_SetSpace(tcb2, fault_ep, seL4_CapInitThreadCNode, seL4_NilData,
                      root_vspace, seL4_NilData);

    /* 2. Задаємо пріоритети і запускаємо TCB (у реальному коді — через seL4_TCB_WriteRegisters) */
    /* Налаштування регістрів (PC/RIP, SP/RSP, аргумент у першому регістрі) залежить від архітектури */
    seL4_TCB_Resume(tcb1);
    seL4_TCB_Resume(tcb2);

    /* 3. Чекаємо завершення обох воркерів */
    seL4_Word badge = 0;
    seL4_Wait(done_notif, &badge);
    seL4_Wait(done_notif, &badge);

    size_t final_value = atomic_load_explicit(&counter, memory_order_acquire);
    (void)final_value; /* далі логуємо через ваш serial/debug вивід у seL4 */
}

> Чому тут немає pthread_create і malloc для стеку? У «чистому» seL4 malloc або pthread з'являються лише тоді, коли ви підключаєте бібліотеку рівня користувача (наприклад, musl + libsel4muslcsys / sel4utils / seL4 CAmkES / Microkit). Саме ядро seL4 оперує лише TCB, VSpace, CNode та Endpoint/Notification.
> 
Підхід 2: Окремі адресні простори зі спільною сторінкою (аналог fork + mmap(..., MAP_SHARED))
У seL4 «окремий процес» на рівні пам'яті — це окремий VSpace (PageDirectory / PML4 / PageTable залежно від архітектури) зі своїм TCB та окремим стеком.
Щоб два окремі VSpace бачили один і той самий counter:
 * Ви берете один фізичний Frame capability (створений з Untyped).
 * Мапите цей самий Frame capability у vspace_parent (наприклад, за адресою VA_A) і в vspace_child1 (наприклад, за адресою VA_B), і в vspace_child2 (наприклад, за адресою VA_C) з правами seL4_ReadWrite.
 * Оскільки це один і той самий фізичний фрейм, запис за VA_B у першому адресного просторі та запис за VA_C у другому змінюють ту саму фізичну пам'ять — це і є аналог MAP_SHARED.
#include <sel4/sel4.h>
#include <stdatomic.h>
#include <stddef.h>

#define ITERATIONS 100000U

typedef struct {
    atomic_size_t *shared_counter; /* Віртуальна адреса фрейму у VSpace цього воркера */
    seL4_CPtr done_notif;
} child_args_t;

static void child_worker(seL4_Word arg0, seL4_Word arg1) {
    (void)arg1;
    child_args_t *args = (child_args_t *)(uintptr_t)arg0;

    for (size_t i = 0; i < ITERATIONS; i++) {
        atomic_fetch_add_explicit(args->shared_counter, 1, memory_order_relaxed);
    }

    seL4_Signal(args->done_notif);
    seL4_TCB_Suspend(seL4_CapInitThreadTCB);
    for (;;) {}
}

void run_separate_vspaces_shared_frame(
    seL4_CPtr parent_vspace,
    seL4_CPtr child1_vspace, seL4_CPtr child1_tcb,
    seL4_CPtr child2_vspace, seL4_CPtr child2_tcb,
    seL4_CPtr shared_frame_cap, /* Один фізичний фрейм, підготовлений з Untyped */
    atomic_size_t *va_in_parent,
    atomic_size_t *va_in_child1,
    atomic_size_t *va_in_child2,
    seL4_CPtr done_notif,
    seL4_CPtr fault_ep
) {
    /* 1. Мапимо ОДИН і той самий Frame у три різні VSpace */
    /* У реальному коді перед цим також створюються/мапляться проміжні PageTable/PD/PUD за потреби */
    seL4_ARM_Page_Map(shared_frame_cap, parent_vspace, (seL4_Word)va_in_parent,
                      seL4_ReadWrite, seL4_ARM_Default_VMAttributes);
    seL4_ARM_Page_Map(shared_frame_cap, child1_vspace, (seL4_Word)va_in_child1,
                      seL4_ReadWrite, seL4_ARM_Default_VMAttributes);
    seL4_ARM_Page_Map(shared_frame_cap, child2_vspace, (seL4_Word)va_in_child2,
                      seL4_ReadWrite, seL4_ARM_Default_VMAttributes);

    atomic_init(va_in_parent, 0);

    static child_args_t c1_args;
    static child_args_t c2_args;
    c1_args.shared_counter = va_in_child1;
    c1_args.done_notif = done_notif;
    c2_args.shared_counter = va_in_child2;
    c2_args.done_notif = done_notif;

    /* 2. Прив'язуємо кожного воркера до ЙОГО ВЛАСНОГО VSpace */
    seL4_TCB_SetSpace(child1_tcb, fault_ep, seL4_CapInitThreadCNode, seL4_NilData,
                      child1_vspace, seL4_NilData);
    seL4_TCB_SetSpace(child2_tcb, fault_ep, seL4_CapInitThreadCNode, seL4_NilData,
                      child2_vspace, seL4_NilData);

    /* 3. Встановлюємо регістри (PC, SP, аргумент) для кожного TCB та запускаємо */
    seL4_TCB_Resume(child1_tcb);
    seL4_TCB_Resume(child2_tcb);

    /* 4. Чекаємо завершення обох окремих просторів виконання */
    seL4_Word badge = 0;
    seL4_Wait(done_notif, &badge);
    seL4_Wait(done_notif, &badge);

    size_t final_value = atomic_load_explicit(va_in_parent, memory_order_acquire);
    (void)final_value;
}

(Примітка: seL4_ARM_Page_Map наведено як приклад виклику мапінгу сторінки; на x86_64 використовується відповідний виклик архітектури, а в проєктах зазвичай ховають деталі таблиць сторінок за хелперами на кшталт sel4utils або фреймворками типу Microkit / CAmkES, де спільну пам'ять описують декларативно як memory_region.)
Головний висновок для порівняння з Linux та Multics
 * Linux сам керує процесами, fork(), mmap() і ховає апаратні таблиці сторінок за системними викликами.
 * seL4 не нав'язує «процес» як монолітну сутність: ви самі компонуєте TCB + VSpace + CSpace + Endpoint/Notification. Через це «потоки» і «окремі процеси зі спільною пам'яттю» в seL4 виглядають концептуально дуже близько — різниця в тому, чи ділять вони один VSpace, чи маплять спільний Frame у різні VSpace.
 * 
