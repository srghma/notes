#!/usr/bin/env nu

let projects_dir = ("~/projects" | path expand)

let repos = [
    "con-leche"
    "lean4lean"
    "lean4lean-model"
    "metarocq"
    "metarocq-Expr"
    "domain-semantics-lean"
    "ConZF"
    "cic-model"
    "qdt"
    "anders"
    "narya"
    "rzk"
    "CubicalDk"
    "lean-inductive-models"
    "con-panqueque"
    "lean-mini-kernel"
    "Canonical-min"
    "metalean"
    "Lean0"
    "Rocq4All"
] | uniq

mut debug_log = []

for name in $repos {
    let matched = (
        ls $projects_dir
        | where type == dir and (($it.name | path basename | str lowercase) == ($name | str lowercase))
    )

    if ($matched | is-empty) {
        let msg = $"⚠️  ($name): not found in ($projects_dir)"
        print $"(ansi yellow)($msg)(ansi reset)"
        $debug_log = ($debug_log | append $msg)
        continue
    }

    let target = ($matched | first | get name)
    let repo_basename = ($target | path basename)

    if not ($target | path join ".git" | path exists) {
        let msg = $"• ($repo_basename): exists but not a git repo"
        print $"(ansi dark_gray)($msg)(ansi reset)"
        $debug_log = ($debug_log | append $msg)
        continue
    }

    let header = $"==> Pulling ($repo_basename) [($target)]..."
    print $"\n(ansi cyan_bold)($header)(ansi reset)"
    $debug_log = ($debug_log | append "" | append $header)

    # Capture stdout and stderr
    let res = (do { git -C $target pull } | complete)

    if ($res.stdout | str trim | is-not-empty) {
        print $res.stdout
        $debug_log = ($debug_log | append ($res.stdout | str trim))
    }

    if ($res.exit_code != 0) {
        let err_msg = $"✖ Failed to pull ($repo_basename):\n($res.stderr | str trim)"
        print $"(ansi red_bold)($err_msg)(ansi reset)"
        $debug_log = ($debug_log | append $err_msg)
    } else if ($res.stderr | str trim | is-not-empty) {
        print $res.stderr
        $debug_log = ($debug_log | append ($res.stderr | str trim))
    }
}

# Copy full output to CopyQ clipboard
$debug_log | str join "\n" | copyq add -
print $"\n(ansi green)✔ Debug log copied to CopyQ!(ansi reset)"
