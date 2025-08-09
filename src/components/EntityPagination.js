'use client'

import { Pagination } from "flowbite-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const EntityPagination = ({ page, totalPages, itemsPerPage, totalItems }) => {
    const pathname = usePathname();
    const { replace } = useRouter();
    const searchParams = useSearchParams();

    const handlePageChange = newPage => {

        console.log(totalPages);
        const params=new URLSearchParams(searchParams.toString());
        params.set('page', newPage);
        replace(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="flex flex-row justify-end items-center mt-2">
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
            <h5 className="mt-2 mx-5">Total items: {totalItems}</h5>
        </div>
    );
}
export default EntityPagination;