import DashboardStats from "../../components/Dashboard/DashboardStats";
import QuickActions from "../../components/Dashboard/QuickActions";
import RecentActivity from "../../components/Dashboard/RecentActivity";
import TodaysFocus from "../../components/Dashboard/TodaysFocus";

export default function Dashboard() {

    return (

        <div className="space-y-8">

            <TodaysFocus />

            <DashboardStats />

            <QuickActions />

            <RecentActivity />

        </div>

    );

}