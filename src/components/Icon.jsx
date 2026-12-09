import {
  Award, Puzzle, BookOpen, Hammer, Users, Code2, Layout, Server, Database,
  Layers, Wrench, MapPinned, Leaf, GraduationCap, CarTaxiFront, Circle,
} from 'lucide-react'

// Only the icons referenced in data/content.js are bundled (keeps the build small).
const icons = { Award, Puzzle, BookOpen, Hammer, Users, Code2, Layout, Server, Database, Layers, Wrench, MapPinned, Leaf, GraduationCap, CarTaxiFront }

export default function Icon({ name, size = 20, ...rest }) {
  const Cmp = icons[name] || Circle
  return <Cmp size={size} aria-hidden="true" {...rest} />
}
