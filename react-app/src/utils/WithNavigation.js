import React from "react";
import { useNavigate } from "react-router-dom";

export function WithNavigation(WrappedComponent) {
  function ComponentWithNavigation(props) {
    const navigate = useNavigate();

    return <WrappedComponent {...props} navigate={navigate} />;
  }

  return ComponentWithNavigation;
}