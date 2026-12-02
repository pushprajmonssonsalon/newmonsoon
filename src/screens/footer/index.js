"use client";
import { companyInfo } from "../../data/companyInfo";

import { BsInstagram } from "react-icons/bs";
import { FaFacebook, FaYoutube, FaTwitter, FaPinterest } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoCall, IoMail } from "react-icons/io5";
import logo from "../../assets/images/monsoonlogo.webp";
const NewFooter = () => {
   return (
      <>
      
        <footer className="bg-[#1b1b1b] text-neutral-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
         <div className="">
            <img
              src={logo}
              alt="Monsoon Salon"
              width="153"
              height="50"
              className="h-[50px] w-auto mb-5"
            />
          </div>
          <p className="text-sm leading-relaxed">
            Experience luxury beauty services with premium ambience and expert stylists across India.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h2 className="text-white font-semibold mb-4">Explore</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/academy">Academy</Link></li>
            <li><Link to="/franchise-enquiry">Franchise</Link></li>
            <li><Link to="/franchise/cost">Franchise Cost</Link></li>
            <li><Link to="/best-salon-franchise-in-india">Best Salon Franchise</Link></li>
            <li><Link to="/affordable-salon-franchise">Affordable Salon Franchise</Link></li>
            <li><Link to="/about-us">About</Link></li>
            <li><Link to={companyInfo.profileUrl}>Company Profile</Link></li>
            <li><Link to={companyInfo.founder.profileUrl}>Our Leadership</Link></li>
            <li><Link to="/contact-us">Contact</Link></li>
            <li><Link to="/privacypolicy">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-white font-semibold mb-4">Contact</h2>
          <ul className="space-y-2 text-sm">
           <li className='text-sm flex gap-2 items-center font-light text-white cursor-pointer'><IoCall size={20} aria-hidden="true" /><a href="tel:+919315788084">9315788084</a></li>
            <li className='text-sm flex gap-2 items-center font-light text-white cursor-pointer'><IoMail size={20} aria-hidden="true" /><a href="mailto:info@monsoonsalon.com">info@monsoonsalon.com</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-white font-semibold mb-4">Follow Us</h2>
         <div className='flex flex-row gap-x-3 md:gap-x-5'>
               <a target="_blank" rel="noopener noreferrer" aria-label="Follow Monsoon Salon on Instagram" href={companyInfo.socialProfiles.instagram} ><span className='text-md font-light text-white cursor-pointer hover:scale-110'><BsInstagram /></span></a>
               <a target="_blank" rel="noopener noreferrer" aria-label="Follow Monsoon Salon on Facebook" href={companyInfo.socialProfiles.facebook}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaFacebook /></span></a>
               <a target="_blank" rel="noopener noreferrer" aria-label="Follow Monsoon Salon on YouTube" href={companyInfo.socialProfiles.youtube}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaYoutube /></span></a>
               <a target="_blank" rel="noopener noreferrer" aria-label="Follow Monsoon Salon on X (Twitter)" href={companyInfo.socialProfiles.twitter}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaTwitter /></span></a>
               <a target="_blank" rel="noopener noreferrer" aria-label="Follow Monsoon Salon on Pinterest" href={companyInfo.socialProfiles.pinterest}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaPinterest /></span></a>
            </div>
        </div>
      </div>

      <div className="border-t border-neutral-700 mt-4 pt-2 px-3 text-center text-sm text-neutral-400">
         <div className='text-sm md:text-md mb-5 font-light text-white text-center mt-3'>{companyInfo.legalDisclosureName}</div>
         <div className='text-sm md:text-md font-light text-white text-center mt-3'>Address: {companyInfo.headquarters.address}</div>
     
      </div>
    </footer>

      {/* <div className='px-5 py-5 md:p-20 flex flex-col bg-primary text-white w-full merriweather-bold-italic '>
      <div className='flex justify-between gap-x-3 gap-y-3 md:justify-around items-start  text-lg  flex-wrap font-normal '>
         <div className='flex flex-col'>
            <h3 className='text-xl foot-link md:text-md mb-5 mt-0 font-normal text-white '>Information</h3>
            <div className="flex flex-col gap-1">

            <Link to={"/privacypolicy"}><h4 className='text-sm btn-hover after:bg-white font-light text-white cursor-pointer'>Privacy Policy</h4></Link>
            </div>
         </div>
         <div className='flex flex-col'>
            <h3 className='text-xl foot-link md:text-md mb-5 mt-0 font-normal text-white '>Join us</h3>
            <div className="flex flex-col gap-1">

            <Link to={"/contact-us"}><h4 className='text-sm btn-hover after:bg-white font-light text-white cursor-pointer'>Contact us</h4></Link>
            <Link to={"/franchise-enquiry"}><h4 className='text-sm btn-hover after:bg-white font-light text-white cursor-pointer'>Franchise</h4></Link>
            </div>
         </div>
       
         <div className='flex flex-col'>
            <h3 className='text-xl foot-link md:text-md mb-5 mt-0 font-normal text-white  md:mt-0'>Get in touch</h3>
            <div className="flex flex-col gap-3">

            <h4 className='text-sm flex gap-2 items-center font-light text-white cursor-pointer'><IoCall size={20} />9315788084</h4>
            <h4 className='text-sm flex gap-2 items-center font-light text-white cursor-pointer'><IoMail size={20} />info@monsoonsalon.com</h4>
            </div>
         </div>
         <div className='flex flex-col'>
            <h3 className='text-xl foot-link  md:text-md mb-5 font-normal text-white  mt-0'>Our Social Media</h3>
            <div className='flex flex-row gap-x-3 md:gap-x-5'>
               <a target="_blank" rel="noopener noreferrer" href={"https://www.instagram.com/monsoonsalon/"} ><span className='text-md font-light text-white cursor-pointer hover:scale-110'><BsInstagram /></span></a>
               <a target="_blank" rel="noopener noreferrer" href={"https://www.facebook.com/monsoonsalon/"}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaFacebook /></span></a>
               <a target="_blank" rel="noopener noreferrer" href={"https://www.youtube.com/user/monsoonsalon"}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaYoutube /></span></a>
               <a target="_blank" rel="noopener noreferrer" href={"https://twitter.com/monsoonsalon"}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaTwitter /></span></a>
               <a target="_blank" rel="noopener noreferrer" href={"https://in.pinterest.com/monsoonsalon/"}><span className='text-md font-light text-white cursor-pointer hover:scale-110'><FaPinterest /></span></a>
            </div>
         </div>
      </div>
      <div className='border-t-2 border-white mt-4 pt-2'>
         <div className='text-sm md:text-md mb-5 font-light text-white text-center mt-3'>{companyInfo.legalDisclosureName}</div>
         <div className='text-sm md:text-md font-light text-white text-center mt-3'>Address: {companyInfo.headquarters.address}</div>
      </div>
   </div> */}

      </>
   
   )
}

export default NewFooter
