import { createBrowserRouter } from "react-router";
import Dashboard from "../dashboard/Dashboard";
import Login from "../pages/Login";
import UserRegister from "../pages/UserRegister";
import HrRegister from "../pages/HrRegister";
import DashboardLayout from "../layouts/DashboardLayout";
import AddAsset from "../dashboard/AddAsset";
import AllAssetRequests from "../dashboard/AllAssetRequests";
import MyEmployee from "../dashboard/MyEmployee";
import UpgradePlanes from "../dashboard/UpgradePlanes";

export const routes = createBrowserRouter([
    {
       path:'/',
       Component: DashboardLayout,
       children: [
        {
            index: true,
            Component: Dashboard
        },
        {
            path:'add-asset',
            Component: AddAsset
        },
        {
            path:'all-requests',
            Component: AllAssetRequests
        },
        {
            path:'my-employee',
            Component: MyEmployee
        },
        {
            path:'/update-plans',
            Component: UpgradePlanes
        }
       ]
    },
    {
        path:'dashboard',
        element: <Dashboard/>
    },
    {
        path: 'login',
        element: <Login/>
    },
    {
        path: 'user-register',
        element: <UserRegister/>
    },
    {
        path:'hr-register',
        element: <HrRegister/>
    }
])