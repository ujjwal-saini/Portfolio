import React from 'react'
import Home from './home'
import About from './about'
import Experience from './experience'
import Project from './project'
import Contact from './contact'
import Skill from './skill'

function Main() {
  return (
    <div>
      <section id='Home'> <Home /> </section>
      <section id='About'> <About /> </section>
      <section id='skill'> <Skill /> </section>
      <section id='Experience'> <Experience /> </section>
      <section id='Project'> <Project /></section>
      <section id='Contact'> <Contact /> </section>
    </div>
  )
}

export default Main