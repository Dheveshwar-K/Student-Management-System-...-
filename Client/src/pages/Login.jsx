import {useState} from "react";
import { loginStudent } from "../services/StudentApi"; 

function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try{
     const response = await loginStudent ({
      email : email,
      password : password 
     }); 
     alert(response.message); 
    }
  catch(error){
    alert(error.response?.data?.message || error.message)
  }
  };
  return(
    <form onSubmit = {handleLogin}>
      <h2>Student Login</h2>

      <input
      type="email"
      placeholder="enter email:"
      value={email}
      onChange={(e)=>setEmail(e.target.value)}/>
      <input
      type="password"
      placeholder="enter password:"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}/>
     <button type="submit">Login</button>
    </form>
  )
}




export default Login 














// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"

// function Login() {
//   return (
//     <Card className="flex flex-1  h-110 mt-10 mx-auto items=center pr-1 w-full max-w-sm bg-purple-100">
//       <CardHeader>
//         <CardTitle className="text-xl font-bold">Login to your account</CardTitle>
//         <CardDescription>
//           Enter your email below to login to your account
//         </CardDescription>
//         <CardAction>
//           <Button variant="link">Sign Up</Button>
//         </CardAction>
//       </CardHeader>
//       <CardContent>
//         <form>
//           <div className="flex flex-col gap-6">
//             <div className="grid gap-2">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="m@example.com"
//                 required
//               />
//             </div>
//             <div className="grid gap-2">
//               <div className="flex items-center">
//                 <Label htmlFor="password">Password</Label>
//                 <a
//                   href="#"
//                   className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
//                 >
//                   Forgot your password?
//                 </a>
//               </div>
//               <Input id="password" type="password" required />
//             </div>
//           </div>
//         </form>
//       </CardContent>
//       <CardFooter className="flex-col gap-2">
//         <Button type="submit" className="w-full">
//           Login
//         </Button>
//         <Button variant="outline" className="w-full">
//           Login with Google
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }
// export default Login 
