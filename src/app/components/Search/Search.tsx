import {FC} from 'react';

interface ISearch {
    query: string;
    title: string;
    onChange: any;
    onReset?: () => void;
}

export const Search: FC<ISearch> = ({query, title, onChange, onReset}) => {
    return (
        <div className="flex flex-col">
        <p className="mb-4 text-[20px]">{title}</p>
        <div className="flex">
        <p>
          Searching for:
        </p>
        <span id="search-term"></span>
      
        <input placeholder="Enter Name" className="w-[200px] ml-4" style={{ border: "1px solid black" }} value={query} onChange={onChange} />
        </div>
        {onReset && <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-[200px] mt-4 mb-4" onClick={onReset}>Reset Search</button>}
      </div>
    )
}