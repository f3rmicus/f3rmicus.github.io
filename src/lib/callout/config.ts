export const CALLOUTS = {
  note: {
    icon: ["Info"],
    color: "#0090ff"
  },
  tip: {
    icon: ["Lightbulb"],
    color: "#30a46c"
  },
  warning: {
    icon: ["TriangleAlert", "AlertTriangle"],
    color: "#ffc53d"
  },
  danger: {
    icon: ["OctagonAlert", "AlertOctagon"],
    color: "#e5484d"
  },
  question: {
    icon: ["CircleQuestionMark"],
    color: "#8e4ec6"
  },
  example: {
    icon: ["FlaskConical"],
    color: "#12a594"
  },
} as const satisfies Record<string, { icon: readonly string[]; color: string }>;