import Link from "next/link";



const Create = () => {
    return(
        <div>
            <h1>Upload Job description</h1>
            <p>Option 1 : Doc</p> 
            <p>Option 2 : PDF</p>
            <p>Option 3 : Image</p>
            <h1>View Resume</h1>
            <Link href="/dashboard/123" className="text-blue-400">Resume</Link>
        </div>
    )
}
export default Create;