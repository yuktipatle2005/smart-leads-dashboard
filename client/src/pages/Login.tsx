import {
  useState
} from "react";

import api from
"../services/api";


export default function Login() {

  const [

    email,

    setEmail

  ] = useState("");


  const [

    password,

    setPassword

  ] = useState("");


 const handleLogin =
async () => {

  try {

    const res =
      await api.post(

        "/auth/login",

        {
          email,
          password
        }
      );


    console.log(
      "LOGIN:",
      res.data
    );


    localStorage.setItem(

      "token",

      res.data.token
    );


    window.location.href =
    "/dashboard";

  } catch (error) {

    console.log(
      error
    );

    alert(
      "Login failed"
    );
  }
};


  return (

    <div
    className="h-screen flex items-center justify-center bg-gray-100">

      <div
      className="w-96 bg-white p-6 rounded shadow">

        <h1
        className="text-2xl font-bold mb-4">

          Smart Leads Login

        </h1>


        <input

        placeholder="Email"

        className="border p-2 w-full mb-3"

        onChange={(e)=>

        setEmail(
        e.target.value
        )}
        />


        <input

        type="password"

        placeholder="Password"

        className="border p-2 w-full mb-3"

        onChange={(e)=>

        setPassword(
        e.target.value
        )}
        />


        <button

        onClick={handleLogin}

        className="bg-black text-white px-4 py-2 w-full">

          Login

        </button>

      </div>

    </div>
  );
}