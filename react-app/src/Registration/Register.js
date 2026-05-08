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
      [e.target.name]: e.target.value,
      errmsg: "" 
    })
  }

  onSubmit = async (e) => {
    e.preventDefault()

    const { fullname, email, password } = this.state

    if (!fullname || !email || !password) {
      this.setState({ errmsg: "All fields are required" })
      return
    }

    if (password.length < 6) {
      this.setState({ errmsg: "Password must be at least 6 characters" })
      return
    }

    const temp = { fullname, email, password }

    try {
      const result = await axios.post(
        "https://my-backend-resumebuilder.onrender.com/register",
        temp
      )

      console.log(result.data)

      this.setState({
        posts: [...this.state.posts, temp],
        fullname: '',
        email: '',
        password: '',
        errmsg: ""
      })

      this.props.navigate("/")
      alert("User Registered Successfully")

    } catch (error) {
      let message = "Something went wrong"

      if (error.response) {
        message = error.response.data.msg || "Registration failed"
      } else if (error.request) {
        message = "Server not responding"
      }

      this.setState({ errmsg: message })
      console.log(error)
    }
  }

  render() {
  const { fullname, email, password } = this.state

  return (
    <div className="register-wrapper">
      <div className="register-box">

        <h1>Registration Form: </h1>

        <form onSubmit={this.onSubmit} autoComplete="off">
          <input
            type="text"
            name="fullname"
            value={fullname}
            onChange={this.changeHandler}
            placeholder="ENTER FULL NAME"
            autoComplete="off"
          /><br />

          <input
            type="text"
            name="email"
            value={email}
            onChange={this.changeHandler}
            placeholder="ENTER EMAIL"
            autoComplete="off"
          /><br />

          <input
            type="password"
            name="password"
            value={password}
            onChange={this.changeHandler}
            placeholder="ENTER PASSWORD"
            autoComplete="off"
          /><br />

          {this.state.errmsg && (
            <p className="error-text">{this.state.errmsg}</p>
          )}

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