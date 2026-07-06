# Exit code
1

# stdout
```
  x import(no-cycle): Dependency cycle detected
    ,-[files/main.ts:9:19]
  8 | // undetected (a false negative).
  9 | import { c } from "./c.custom";
    :                   ^^^^^^^^^^^^
 10 | 
    `----
  help: Refactor to remove the cycle. Consider extracting shared code into a separate module that both files can import.
  note: These paths form a cycle:
           ╭──▶ ./c.custom (files/c.custom)
           │         ⬇ imports
           │    ./main (files/main.ts)
           ╰─────────╯ imports the current file

Found 0 warnings and 1 error.
Finished in Xms on 2 files with 60 rules using X threads.
```

# stderr
```
```
