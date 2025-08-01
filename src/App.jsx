import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Header(props){
  const logoLetters = props.logo.slice(0,props.logo.length -1).join(' ');
  const lastLetter = props.logo.slice(props.logo.length - 1)
  return(
    <header>
      <h1>{logoLetters} <span>{lastLetter}</span></h1>
      <NavList navItems={props.navItems}/>
    </header>
  )
}

function NavList(props){
  const navItems = Array(...props.navItems);
  
  return(
    <nav>
      {navItems.map((element, index) => (
          <a href='#' key={index}>{element}</a>
        ))}
    </nav>
  )
}

function HeroSection(props){
  return(
      <section className='hero'>
        <div className='container'>
          <h2>{props.sectionHeader[0]}</h2>
          <h2>{props.sectionHeader[1]}</h2>
          <p>Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. </p>
          <Button text={props.buttonText}></Button>
        </div>
        <HeroKPIs/>
      </section>
    )
}

function Button(props){
  return <button>{props.text}</button>
}

function HeroKPIs(){
  return(
    <div id='kpis'>
      <KPI title='Clients' value='3K+' />
      <KPI title='Projects' value='10K+' />
      <KPI title='Employee' value='500K+' />
      <KPI title='Years' value='10K+' />
    </div>
  )
}

function KPI(props){
  return(
    <div className='kpi'>
      <h5>{props.title}</h5>
      <h3>{props.value}</h3>
    </div>
  )
}

function App() {

  return (
      <main>
        <Header logo={['S','P','A','C','E','Y']} navItems={['Services','Blog','Shop Now']}></Header>
        <HeroSection sectionHeader={['Creativity is a Most','Valueable Asset']} buttonText='Get Started'></HeroSection>
      </main>
  )
}

export default App
