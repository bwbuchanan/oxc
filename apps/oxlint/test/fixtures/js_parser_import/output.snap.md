# Exit code
1

# stdout
```
  x import(no-cycle): Dependency cycle detected
   ,-[files/a.custom:3:19]
 2 | // `import/no-cycle` can only detect it if these files take part in the module graph.
 3 | import { b } from "./b.custom";
   :                   ^^^^^^^^^^^^
 4 | 
   `----
  help: Refactor to remove the cycle. Consider extracting shared code into a separate module that both files can import.
  note: These paths form a cycle:
           ╭──▶ ./b.custom (files/b.custom)
           │         ⬇ imports
           │    ./a.custom (files/a.custom)
           ╰─────────╯ imports the current file

  x import(no-cycle): Dependency cycle detected
   ,-[files/b.custom:1:19]
 1 | import { a } from "./a.custom";
   :                   ^^^^^^^^^^^^
 2 | 
   `----
  help: Refactor to remove the cycle. Consider extracting shared code into a separate module that both files can import.
  note: These paths form a cycle:
           ╭──▶ ./a.custom (files/a.custom)
           │         ⬇ imports
           │    ./b.custom (files/b.custom)
           ╰─────────╯ imports the current file

  x import(no-cycle): Dependency cycle detected
   ,-[files/c.custom:1:22]
 1 | import { main } from "./main";
   :                      ^^^^^^^^
 2 | 
   `----
  help: Refactor to remove the cycle. Consider extracting shared code into a separate module that both files can import.
  note: These paths form a cycle:
           ╭──▶ ./main (files/main.ts)
           │         ⬇ imports
           │    ./c.custom (files/c.custom)
           ╰─────────╯ imports the current file

  x import(no-cycle): Dependency cycle detected
   ,-[files/main.ts:4:19]
 3 | // resolve custom-parser files in both directions (as importer and importee).
 4 | import { c } from "./c.custom";
   :                   ^^^^^^^^^^^^
 5 | 
   `----
  help: Refactor to remove the cycle. Consider extracting shared code into a separate module that both files can import.
  note: These paths form a cycle:
           ╭──▶ ./c.custom (files/c.custom)
           │         ⬇ imports
           │    ./main (files/main.ts)
           ╰─────────╯ imports the current file

Found 0 warnings and 4 errors.
Finished in Xms on 4 files with 60 rules using X threads.
```

# stderr
```
```
