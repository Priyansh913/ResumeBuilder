import React, { Component } from 'react'
import { Link } from "react-router-dom"
import axios from "axios"
import { WithNavigation } from '../utils/WithNavigation'
import "./Login.css"

class Login extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       email: '',
       password: '',
       errmsg: '',
       isloggedIn: false
    }
  }

  changeHandlers = (e) => {
    this.setState({
        [e.target.name]: e.target.value,
        errmsg: "" 
    })
  }

  onSubmit = (e) => {
    e.preventDefault()

    if (!this.state.email || !this.state.password) {
      this.setState({ errmsg: "All fields are required" })
      return
    }

    if (this.state.password.length < 6) {
      this.setState({ errmsg: "Password must be at least 6 characters" })
      return
    }

    const data = { 
        email: this.state.email, 
        password: this.state.password 
    }

    axios.post("https://my-backend-resumebuilder.onrender.com/login", data).then(
        (result) => {
            localStorage.setItem("token", result.data.token)

            this.setState({
                isloggedIn: true,
                errmsg: ""
            })

            this.props.navigate(`/home`);

            alert(result.data.msg)
            console.log(result)
        }
    ).catch ((err) => {
        let message = "Something went wrong"

        if (err.response) {
            message = err.response.data.msg || "Invalid email or password"
        } 
        else if (err.request) {
            message = "Server not responding"
        }

        this.setState({
            errmsg: message
        })

        alert(message)
        console.log(err)
    })
  }

  render() {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h1>Login Form: </h1>

        <form onSubmit={this.onSubmit}>
          <input
            type="email"
            name="email"
            value={this.state.email}
            onChange={this.changeHandlers}
            placeholder="ENTER EMAIL"
          /> <br />

          <input
            type="password"
            name="password"
            value={this.state.password}
            onChange={this.changeHandlers}
            placeholder="ENTER PASSWORD"
            autoComplete="off"
          /> <br /><br />

          {this.state.errmsg && (
            <p className="error-text">{this.state.errmsg}</p>
          )}

          <input type="submit" value="Submit" />
        </form>

        <div className="register-text">
          Don't have an account?{" "}
          <Link to="/register">Click to Register</Link>
        </div>
      </div>
    </div>
  )
}
}

export default WithNavigation(Login);