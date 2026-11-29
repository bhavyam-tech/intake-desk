# Component review

The playground puts a fictional case file in front of a shift operator. Tabs switch between its summary, documents and handoff note. A disclosure opens the review checklist. A modal asks the operator to confirm the handoff. Each component has typed props and uses React without a component library.

## Two differences found in the shadcn/ui source

1. **Dialog composition and dismissal.** The shadcn dialog groups its overlay and content in a portal and can render an icon close control with a screen-reader label. Its footer can render a separate close control. This playground uses the browser's native dialog top layer and backdrop. Its visible Cancel button handles dismissal and Escape works natively. Consumers who want a separate close icon or a custom overlay would need to extend the component. [Generated dialog source](https://ui.shadcn.com/r/styles/new-york-v4/dialog.json)
2. **Tab orientation and layout.** The shadcn wrapper passes an orientation prop to the Radix root. Its list styles and active indicator adapt to vertical tabs. The custom playground uses a horizontal tablist with Left, Right, Home and End. Up and Down retain native scrolling behavior. Supporting a vertical list would require setting its orientation and switching its arrow mapping together. [Generated tabs source](https://ui.shadcn.com/r/styles/new-york-v4/tabs.json)

The two upstream source files and their MIT license are in `comparison/upstream/`. They were retrieved from the official shadcn/ui repository as references for this comparison. In a configured shadcn/ui project, `npx shadcn@latest add dialog tabs` installs the equivalents and their Radix dependencies. [Installation guide](https://ui.shadcn.com/docs/installation/vite)

## Keyboard acceptance checks

| Control | Keys | Expected result |
| --- | --- | --- |
| Summary tab | Tab, Right, End, Home | Focus reaches one tab. Selection and the visible panel follow the arrow and boundary keys. |
| Active panel | Tab | The active panel receives focus. Inactive panels are hidden. |
| Review handoff | Enter | The dialog opens and Cancel receives focus. |
| Dialog | Shift+Tab, Tab, Escape | The two actions wrap in both directions. Escape dismisses and restores focus to the opener. |
| Mark ready | Enter | The status changes and focus returns to Review handoff. |
| Review criteria | Space or Enter | The checklist toggles. The expanded state matches the visible content. |

The automated navigation tests cover arrow wrapping, first and last selection, vertical and unrelated keys, and list boundaries. Browser focus and assistive-technology announcements also merit manual checks.

## References

- [W3C dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [W3C tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [W3C disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
