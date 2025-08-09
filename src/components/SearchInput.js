'use client'

import { Label, TextInput } from "flowbite-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";


const SearchInput = ({ search }) => {

    const pathname = usePathname();
    const { replace } = useRouter();
    const searchParams = useSearchParams();

    const handleSearchChange = e => {
            const params = new URLSearchParams(searchParams.toString());
            if(e.target.value){
            params.set('search', e.target.value);
            }else{
                params.delete('search');
            }
            replace(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="w-full flex flex-row items-center gap-5">
            <div className="mb-2">
                <Label htmlFor="base">Buscar: </Label>
            </div>
            <TextInput id="base" type="text" sizing="md" className="w-full" value={search} onChange={handleSearchChange} />
        </div>
    );
}
export default SearchInput;