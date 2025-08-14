import { BaggageClaim, UserMinus } from "lucide-react";
import { useEffect, useState } from "react";

const List = () => {
    const [Experts, setExperts] = useState([]);
    useEffect(() => {
        fetch('./experts.json')
        .then((res) => res.json())
        .then((data) => setExperts(data))
    },[])

    const [Team,setTeam] = useState([]);
    const add = (data) => {
        const exists = Team.find((item) => item.name ===data.name);
        if (!exists){
        setTeam([...Team,{img: data.img, name: data.name, total: 1, salary: data.salary}])
        }
    }

    const removeFromTeam = (name) => {
        setTeam(Team.filter(item => item.name !== name));
    }

    return (
        <div className="w-5/6 flex mx-auto">
            {/* options */}
            <div className="w-3/4 grid grid-cols-3 gap-6">
                {Experts.map((expart) => (
                <div key={expart.id} className="bg-stone-200 shadow-xl p-8 rounded-sm text-center">
                    <div className="mb-4">
                        <img src={expart.img} alt={expart.name} className="w-1/2 h-32 mx-auto object-cover rounded-full" />
                    </div>
                    <p className="text-2xl mb-4">{expart.name}</p>
                    <p className="mb-2"><span className="font-bold">Age: </span>{expart.age}</p>
                    <p className="mb-2"><span className="font-bold">Designation: </span>{expart.designation}</p>
                    <p className="mb-2"><span className="font-bold">Address: </span>{expart.address}</p>
                    <p className="mb-2"><span className="font-bold">Salary: </span>${expart.salary}</p>
                    <button onClick={() => add(expart)}
                        className="bg-blue-600 px-6 py-2 rounded-md text-white flex items-center gap-2 mx-auto mt-10">
                        <BaggageClaim />
                        Add to list
                    </button>
                </div>
                ))};
            </div>
            {/* list */}
            <div className="w-1/4 mx-5">
                <div className="bg-stone-200 shadow-xl p-2 rounded-sm sticky top-0 w-full h-96 overflow-y-auto">
                    <p className="font-bold text-2xl text-center">Expert Added: {Team.length}</p>
                    <p className="font-bold text-2xl text-center mb-10">Total Cost: ${Team.reduce((sum,item) => sum+item.salary, 0)}</p>
                    {Team.map((item) => (
                    <div key={item.name} className="flex m-2">
                        <img src={item.img} alt={item.name} className="rounded-l-md h-18" />
                        <div className="w-full bg-gray-100 font-semibold flex items-center justify-around rounded-md">
                            <p className="text-lg">{item.name}</p>
                            <button onClick={() => removeFromTeam(item.name)} className="text-cyan-800 hover:text-orange-950">
                                <UserMinus/>
                            </button>
                        </div>
                    </div>
                    ))}
                    <button className="w-full bg-sky-600 px-4 py-2 rounded-md text-white mt-4"> Confirm Team </button>
                </div>
            </div>
        </div>
    );
};

export default List;