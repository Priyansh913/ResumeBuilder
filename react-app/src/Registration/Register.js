import React, { Component } from 'react'
import axios from "axios"
import { WithNavigation } from '../utils/WithNavigation'
import { Link } from 'react-router-dom'
import "./Register.css"
class Register extends Component {
  constructor(props) {
    super(props)

    this.state = {
      fullname: '',
      email: '',
      password: '',
      errmsg: '',
      posts: []
    }
  }

  changeHandler = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    })
  }

  onSubmit = async (e) => {
    e.preventDefault()

    const temp = {
      fullname: this.state.fullname,
      email: this.state.email,
      password: this.state.password
    }

    try {
      const result = await axios.post("http://localhost:8080/register", temp)

      console.log(result.data)

      this.setState({
        posts: [...this.state.posts, temp],
        fullname: '',
        email: '',
        password: ''
      })

      this.props.navigate("/")
      
      alert("User Registered Successfully")
    } catch (error) {
      console.log(error)
      this.setState({ errmsg: error.message })
    }
  }

  render() {
  const { fullname, email, password } = this.state

  return (
    <div className="register-wrapper">
      <div className="register-box">

        <h1>Registration Form: </h1>

        <form onSubmit={this.onSubmit}>
          <input
            type="text"
            name="fullname"
            value={fullname}
            onChange={this.changeHandler}
            placeholder="ENTER FULL NAME"
          /><br />

          <input
            type="text"
            name="email"
            value={email}
            onChange={this.changeHandler}
            placeholder="ENTER EMAIL"
          /><br />

          <input
            type="text"
            name="password"
            value={password}
            onChange={this.changeHandler}
            placeholder="ENTER PASSWORD"
          /><br />

          <input type="submit" value="Submit" />
        </form>

        <p>
          Already have an account? <Link to="/">Click here</Link>
        </p>

      </div>
    </div>
  )
}
}

export default WithNavigation(Register)