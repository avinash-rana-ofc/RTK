import React from "react";
import {Navigate} from "react-router-dom";

type Props = {isAuthenticated : boolean; children : React.ReactNode};
const ProtectedRoute : React.FC<Props> = ({isAuthenticated, children}) => isAuthenticated ? <>{children}</> : <Navigate to={"/login"} replace/>;

export default ProtectedRoute;
