import { useState } from "react"

function UploadStudents(){

const [file,setFile] = useState(null)

const uploadFile = async ()=>{

const formData = new FormData()

formData.append("file",file)

await fetch("http://127.0.0.1:5000/upload-students",{
method:"POST",
body:formData
})

alert("Students Uploaded")

}

return(

<div>

<h1 className="text-3xl font-bold mb-6">
Upload Students Excel
</h1>

<input
type="file"
accept=".xlsx"
onChange={(e)=>setFile(e.target.files[0])}
/>

<button
onClick={uploadFile}
className="bg-blue-600 text-white px-6 py-3 ml-4 rounded"
>
Upload
</button>

</div>

)

}

export default UploadStudents