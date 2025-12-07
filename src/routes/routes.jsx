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
import MyAssets from "../dashboard/MyAssets";
import RequestAsset from "../dashboard/RequestAsset";
import MyTeams from "../dashboard/MyTeams";
import Profile from "../dashboard/Profile";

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
        },
        {
            path:'/my-assets',
            Component: MyAssets
        },
        {
            path:'/request-asset',
            Component: RequestAsset
        },
        {
            path:'/my-teams',
            Component: MyTeams
        },
        {
            path:'/profile',
            Component: Profile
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