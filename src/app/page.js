import AttendedButton from "@/components/AttendedButton";
import EntityTable from "@/components/EntityTable";
import ImageViewer from "@/components/ImageViewer";
import SearchInput from "@/components/SearchInput";
import { asistentes } from "@/data/asistentes";
import { Attendance } from "@/data/dbconnect";
import { Button, Label, TextInput } from "flowbite-react";
import { Op } from "sequelize";

export default async function Home(props) {

  const searchParams = await props.searchParams;
  const search = searchParams.search || "";
  const limit = parseInt(searchParams.itemsPerPage) || 10;
  const page = parseInt(searchParams.page) || 1;

  const columns = [
    {
      key: "id",
      name: "#Nro"
    },
    {
      key: "name",
      name: "Nombres"
    },
    {
      key: "photo",
      name: "Fotografia",
      render: row => {
        return (<ImageViewer src={`/photos/${row.photo}`} />)
      }
    },
    {
      key: "attended",
      name: "Asistio",
      align: "center",
      render: row => {
        return (<>
          {row.attended ?
            <div className="flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="green" className="size-14">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            :
            <div className="flex justify-center">
              <AttendedButton id={row.id} />
            </div>
          }
        </>)
      }
    }
  ]

  const searchOptions = {
    limit: limit,
    offset: (page - 1) * limit
  };

  if (search) {
    searchOptions.where = {
      name: {
        [Op.like]: `%${search}%`
      }
    };
  }

  const { count, rows } = await Attendance.findAndCountAll(searchOptions);

  const totalPages = count === 0 ? 1 : Math.ceil(count/limit);

  

  return (
    <div className="w-full font-sans flex flex-col items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 mt-36">
      <main className="w-full flex flex-col gap-[32px] items-center sm:items-start">
        <SearchInput search={search} />
        <div className="w-full overflow-x-auto">
          <EntityTable cols={columns} rows={rows.map(r => r.toJSON())} pagination={{ page: page, totalPages: totalPages, itemsPerPage: limit, totalItems: count }} />
        </div>
      </main>
    </div>
  );
}
