import { useDispatch } from 'react-redux';
import logout from '../features/userSlice'; // adjust path as needed
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

const Navbar = () => {

    const navigate = useNavigate();
    const [activeModule, setActiveModule] = useState<string | null>(null);

    //   const dispatch = useDispatch();



    const handleLogout = () => {
        // dispatch(logout());
        navigate("/");

        toast.success('Logged out successfully!', {
            position: 'top-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
        });

        // optionally redirect to login page
    };

    return (
        <div className="w-full bg-orange-500 shadow-md px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-white">Loan Eligibility checker</h1>
                

                <NavLink to="/navbar/financialform" className="hover:text-blue-300">Input Form</NavLink>

            {/* <div className="flex gap-4">
                <h3
                    className="text-md font-bold items-center text-white cursor-pointer"
                    onClick={() => setActiveModule('form')}
                >
                    Input Form
                </h3> */}

                <h3 className="text-md font-bold text-white">Calculation Engine</h3>
                <h3 className="text-md font-bold text-white">Visualization</h3>
                <h3 className="text-md font-bold text-white">Recommendation</h3>
                <h3 className="text-md font-bold text-white">Report Generation</h3>


                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                    Logout
                </button>
            </div>
      
    );
};

export default Navbar;
