import { FC } from 'react';
import { IAdvocate } from '../../interfaces/IAdvocate';


interface IAdvocateTable {
    filteredAdvocates: IAdvocate[]
}

export const AdvocateTable: FC<IAdvocateTable> = ({filteredAdvocates}) => {
    return (
        <table className="w-full table-auto border-collapse border border-gray-400">
        <thead className="text-[20px]">
          <tr>
          <td className="border border-gray-300 px-4 py-2 font-bold">First Name</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">Last Name</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">City</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">Degree</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">Specialties</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">Years of Experience</td>
          <td className="border border-gray-300 px-4 py-2 font-bold">Phone Number</td>
          </tr>
        </thead>
        <tbody>
          {filteredAdvocates.length > 0 ? filteredAdvocates.map((advocate) => {
            return (
              <tr key={advocate.phoneNumber}>
                <td className="border border-gray-300 px-4 py-2">{advocate.firstName}</td>
                <td className="border border-gray-300 px-4 py-2">{advocate.lastName}</td>
                <td className="border border-gray-300 px-4 py-2">{advocate.city}</td>
                <td className="border border-gray-300 px-4 py-2">{advocate.degree}</td>
                <td className="border border-gray-300 px-4 py-2">
                  {advocate.specialties.map((s, i) => (
                    <div key={i}>{s}</div>
                  ))}
                </td>
                <td className="border border-gray-300 px-4 py-2">{advocate.yearsOfExperience}</td>
                <td className="border border-gray-300 px-4 py-2">{advocate.phoneNumber}</td>
              </tr>
            );
          }): <tr><td>No results found/Enter new search information</td></tr>}
        </tbody>
      </table>
    )
}