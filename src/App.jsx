import { Component } from "react";
import './App.css'

const Toolbar = ({ filters, selected, onSelectFilter }) => {
  return (
    <div className="buttons">

      {filters.map((filter) => (
        <button 
        key={filter}
        className={filter === selected ? "active" : ""}
        onClick={() => onSelectFilter(filter)}
        >
          {filter}</button>
      ))}
    </div>
  )
}

const ProjectList = ({ projects }) => {
  return (
    <div className="projectsImages">
      {projects.map((project, index) => (
        <img 
        key={index}
        src={project.img}
         />
      ))}
    </div>
  )
}

class Portfolio extends Component {
  constructor (props) {
    super(props);
    this.state = {
      selected: "All",
      projects: [{
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/mon.jpg",
  category: "Business Cards"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/codystretch.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_003.jpg",
  category: "Business Cards"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290.png",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
  category: "Business Cards"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_1.png",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_2.png",
  category: "Flayers"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/the_ninetys_brand.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/dia.jpg",
  category: "Business Cards"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
  category: "Business Cards"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197_1.jpg",
  category: "Websites"
}, {
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_3.png",
  category: "Flayers"
      }],
    }
  }

  onSelectFilter = (filter) => {
    this.setState({
      selected: filter
    })
  }

  renderProjects = () => { 
   return this.state.selected === "All" 
   ? this.state.projects
   : this.state.projects.filter((project) => { return project.category === this.state.selected})
  }

  render() {
    const filters = ["All", "Websites", "Flayers", "Business Cards"]
    return(
      <div className="container">
        <Toolbar
  filters={filters}
  selected="All"
  onSelectFilter={this.onSelectFilter}/>
  <ProjectList projects={this.renderProjects()}/>
      </div>
    )
  }
}


function App() {
  return (
    <Portfolio/>
  )
}

export default App
