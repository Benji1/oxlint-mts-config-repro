import { oldFunction } from './deprecated';

// typescript/no-deprecated should fire here because typeAware is enabled in .oxlintrc.mts.
// BUT: the VSCode oxc extension does not evaluate the .mts module, so options.typeAware is
// silently ignored and the rule never fires in the editor.
// The CLI (npm run lint) works correctly — the bug is extension-only.
const result = oldFunction();
console.log(result);
