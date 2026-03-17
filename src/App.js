import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import React, { Component } from "react";
import { NavbarComponents } from "./components";
import { Home, Sukses } from "./pages";

export default class App extends Component {
  render() {
    return (
      <Router>
        <NavbarComponents />

        <main>
          <Switch>
            <Route path="/" component={Home} exact />
            <Route path="/sukses" component={Sukses} />
          </Switch>
        </main>
      </Router>
    );
  }
}