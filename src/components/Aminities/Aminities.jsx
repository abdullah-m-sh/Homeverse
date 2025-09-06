import "./aminities.css";

import { LuCircleParking } from "react-icons/lu";
import { PiSwimmingPool } from "react-icons/pi";
import { PiSecurityCameraBold } from "react-icons/pi";
import { PiSecurityCamera } from "react-icons/pi";
import { LuBriefcaseMedical } from "react-icons/lu";
import { IoLibraryOutline } from "react-icons/io5";
import { LiaBedSolid } from "react-icons/lia";
import { LiaHomeSolid } from "react-icons/lia";
import { MdOutlineToys } from "react-icons/md";

export default function Aminities() {
  return (
    <div className="Aminities">
      <div className="container">
        <h3>Our Aminities</h3>
        <h1>Building Aminities</h1>
        <div className="all-cards">
          <div className="card">
            <div className="card-icon">
                <LuCircleParking/>
            </div>
            <div className="card-title">
                Parking Space
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <PiSwimmingPool/>
            </div>
            <div className="card-title">
                Swimming Pool
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <PiSecurityCameraBold/>
            </div>
            <div className="card-title">
                Private Security
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <LuBriefcaseMedical/>
            </div>
            <div className="card-title">
                Medical Center
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <IoLibraryOutline/>
            </div>
            <div className="card-title">
               Library Area
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <LiaBedSolid/>
            </div>
            <div className="card-title">
                King Size Beds
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <LiaHomeSolid/>
            </div>
            <div className="card-title">
                Smart Homes
            </div>
          </div>
          <div className="card">
            <div className="card-icon">
                <MdOutlineToys/>
            </div>
            <div className="card-title">
                Kid’s Playland  
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
