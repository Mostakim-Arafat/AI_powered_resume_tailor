
import Link from "next/link";


const Dashboard = () => {
    return(
        <div className="min-h-screen">
            <h1>Charts of total number of uploads</h1>
            <h1>ATS score progression</h1>
            <div>
                <Link href={'/dashboard/create'}>Create NEW Resume</Link>
            </div>
        </div>
    )
}
export default Dashboard;