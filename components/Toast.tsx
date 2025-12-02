"use client"

import { ToastContainer } from "react-fox-toast"

const Toast = () => {
    return <ToastContainer position="top-center" isPausedOnHover={true} duration={5000} />
}
 
export default Toast;