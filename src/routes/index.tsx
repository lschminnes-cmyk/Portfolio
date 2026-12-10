import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { ProjectGrid } from '../components/ProjectGrid'
import { MoreSoon } from '../components/MoreSoon'

export const Route = createFileRoute('/')({
  component: () => (<><Hero /><About /><ProjectGrid /><MoreSoon /></>),
})
