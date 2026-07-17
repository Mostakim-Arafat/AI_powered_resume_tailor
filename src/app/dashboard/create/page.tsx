'use client'


import Link from "next/link";
import { useDropzone } from "react-dropzone"
import { JSX } from "react/jsx-runtime";


const Create = () => {

    const { acceptedFiles, getInputProps, getRootProps } = useDropzone({
        accept: {
            "image/jpeg": [],
            "image/png": [],
            "application/pdf": [], 
            "application/msword": [],
        }
    })
    const files: JSX.Element[] = acceptedFiles.map(file => (
        <li key={file.path}>{file.size} - {file.name}</li>
        
    ))



    return (
        <div>
            {/* <h1>Upload Job description</h1> */}
            <section className="container">
                <div {...getRootProps({ className: "dropzone" })}>
                    <input {...getInputProps()} />
                    <p>Drag n drop some files here, or click to select files</p>
                </div>
                <aside>
                    <h4>Files</h4>
                    <ul>{files}</ul>
                </aside>
            </section>
            <p>Option 1 : Doc</p>
            <p>Option 2 : PDF</p>
            <p>Option 3 : Image</p>
            <h1>View Resume</h1>
            <Link href="/dashboard/123" className="text-blue-400">Resume</Link>
        </div>
    )
}
export default Create;