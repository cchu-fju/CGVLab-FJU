// 2026 HCI Hi-fi final project resources.
// Titles and masked members are derived from the existing Low-fi records,
// so both galleries stay consistent without duplicating student information.
import { hciLowfi2026 } from './hciLowfi2026'

const hifiLinks = {
  1: {
    slides: 'https://docs.google.com/presentation/d/1la8taD9JgbVHu8GMqdnkBcCu3RoOp5lm1qaIbtqJl4w/edit?slide=id.h280c5b4de4ac8302_0_0#slide=id.h280c5b4de4ac8302_0_0',
    youtube: 'https://www.youtube.com/watch?v=7iI6gZdwJ0I'
  },
  4: {
    slides: 'https://drive.google.com/file/d/1H2gBbFThmswIkR6Idw6pD1J5oh7eNUBT/view',
    youtube: 'https://www.youtube.com/watch?v=nprRONdy-wY'
  },
  5: {
    slides: 'https://docs.google.com/presentation/d/1izf0XL_mCSc_4hn4OhUfitXcumt6MqP1/edit?slide=id.p1#slide=id.p1',
    youtube: 'https://www.youtube.com/watch?v=-Krl0B8r0yA'
  },
  7: {
    slides: 'https://docs.google.com/presentation/d/1Mba6_XJRN4tGZZt7VEaFg9sBsFfvp6kw/edit?slide=id.p1#slide=id.p1',
    youtube: 'https://www.youtube.com/watch?v=qc-Pn7Qbylc'
  },
  8: {
    slides: 'https://docs.google.com/presentation/d/1UTWW45faJR8-hJ0Tx3J_UdOJRagyQuTWvMWSi6hB6qw/edit?slide=id.h327add21535f8339_5_0#slide=id.h327add21535f8339_5_0',
    youtube: 'https://www.youtube.com/watch?v=lbQnocXFEOw'
  },
  9: {
    slides: 'https://docs.google.com/presentation/d/1oY1IPz2sk-sfTB_qz0c7P6xoAWA-qSkG/edit?slide=id.p11#slide=id.p11',
    youtube: 'https://www.youtube.com/watch?v=7qIulu21ZqU'
  },
  10: {
    slides: "https://docs.google.com/presentation/d/1vy-w6qHIBHPCRfHE7t2Iy0b1EURdm0fMApDj4y7n43g/edit?slide=id.p1#slide=id.p1",
    youtube: "https://www.youtube.com/watch?v=9Qfmij_hHCI"
  }
}

export const hciHifi2026 = hciLowfi2026.map(item => ({
  group: item.group,
  title: item.title,
  members: item.members,
  color: item.color,
  slides: hifiLinks[item.group]?.slides || '',
  youtube: hifiLinks[item.group]?.youtube || ''
}))
