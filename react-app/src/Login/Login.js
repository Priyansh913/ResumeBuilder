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
        [e.target.name]: e.target.value
    })
  }

  onSubmit = (e) => {
    e.preventDefault()

    const data = { 
        email: this.state.email, 
        password: this.state.password 
    }

    axios.post("http://localhost:8080/login", data).then(
        (result) => {
            localStorage.setItem("token", result.data.token)

            this.setState({
                isloggedIn: true
            })

            this.props.navigate(`/home`);

            alert(result.data.msg)
            console.log(result)
        }
    ).catch ((err) => {
        this.setState({
            errmsg: err.message
        })
        alert(err)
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
          /> <br /><br />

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