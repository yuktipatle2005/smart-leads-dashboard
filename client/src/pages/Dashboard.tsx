import {
  useEffect,
  useState
} from "react";

import api from
"../services/api";

import { CSVLink }
from "react-csv";


interface Lead {

  _id: string;

  name: string;

  email: string;

  status: string;

  source: string;
}



export default function Dashboard() {

  const [

    leads,

    setLeads

  ] = useState<
    Lead[]
  >([]);


  const [

    search,

    setSearch

  ] = useState("");


  const [

    debouncedSearch,

    setDebouncedSearch

  ] = useState("");


  const [

    status,

    setStatus

  ] = useState("");


  const [

    loading,

    setLoading

  ] = useState(false);


  const [

    dark,

    setDark

  ] = useState(false);


  const [

    error,

    setError

  ] = useState("");



  useEffect(() => {

    const timer =
      setTimeout(() => {

        setDebouncedSearch(
          search
        );

      }, 500);


    return () =>
      clearTimeout(
        timer
      );

  }, [

    search
  ]);



  const fetchLeads =
  async () => {

    try {

      setLoading(
        true
      );

      setError(
        ""
      );


      const res =
        await api.get(

          `/leads?search=${debouncedSearch}&status=${status}`
        );


      setLeads(
        res.data.data
      );

    } catch {

      setError(
        "Failed to load"
      );

    } finally {

      setLoading(
        false
      );
    }
  };



  useEffect(() => {

    fetchLeads();

  }, [

    debouncedSearch,

    status
  ]);



  return (

    <div

    className={

      dark

      ? "min-h-screen bg-black text-white p-6"

      : "min-h-screen bg-gray-100 p-6"
    }>

      <div
      className="max-w-6xl mx-auto">


        <div
        className="flex justify-between mb-6">


          <h1
          className="text-3xl font-bold">

            Smart Leads Dashboard

          </h1>



          <div
          className="flex gap-3">


            <button

            onClick={()=>

            setDark(
            !dark
            )}

            className="border px-4 py-2 rounded">

              Theme

            </button>



            <CSVLink

            data={leads}

            filename="leads.csv"

            className="bg-black text-white px-4 py-2 rounded">

              Export

            </CSVLink>

          </div>

        </div>



        <div
        className="flex gap-4 mb-6">


          <input

          placeholder="Search"

          className="border p-2 rounded"

          onChange={(e)=>

          setSearch(
          e.target.value
          )}
          />


          <select

          className="border p-2 rounded"

          onChange={(e)=>

          setStatus(
          e.target.value
          )}
          >

            <option value="">
              All
            </option>

            <option value="new">
              New
            </option>

            <option value="qualified">
              Qualified
            </option>

            <option value="lost">
              Lost
            </option>

          </select>

        </div>



        {
        loading &&

        <h2>
          Loading...
        </h2>
        }



        {
        error &&

        <h2>
          {error}
        </h2>
        }



        {
        !loading &&

        leads.length===0 &&

        <h2>
          No leads found
        </h2>
        }



        {

        leads.length > 0 &&

        <table
        className="w-full bg-white text-black">

          <thead>

            <tr>

              <th>
                Name
              </th>

              <th>
                Email
              </th>

              <th>
                Status
              </th>

              <th>
                Source
              </th>

            </tr>

          </thead>


          <tbody>

            {

            leads.map(

            (lead)=>(

              <tr
              key={
              lead._id
              }>

                <td>
                  {lead.name}
                </td>

                <td>
                  {lead.email}
                </td>

                <td>
                  {lead.status}
                </td>

                <td>
                  {lead.source}
                </td>

              </tr>
            ))
            }

          </tbody>

        </table>
        }

      </div>

    </div>
  );
}