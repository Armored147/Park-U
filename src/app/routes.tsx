import { createBrowserRouter } from "react-router"
import { Root } from "./components/Root"
import { Login } from "./components/Login"
import { Register } from "./components/Register"
import { Home } from "./components/Home"
import { ParkingAvailability } from "./components/ParkingAvailability"
import { RechargeCard } from "./components/RechargeCard"
import { PaymentGateway } from "./components/PaymentGateway"
import { Profile } from "./components/Profile"
import { Vehicles } from "./components/Vehicles"
import { ProtectedRoute } from "./components/ProtectedRoute"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Root />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: Home },
      { path: "parking", Component: ParkingAvailability },
      { path: "recharge", Component: RechargeCard },
      { path: "payment", Component: PaymentGateway },
      { path: "profile", Component: Profile },
      { path: "vehicles", Component: Vehicles },
    ],
  },
])