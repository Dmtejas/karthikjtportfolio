import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import FooterLinkList from "./FooterLinkList";

const Footer = () => {
  return (
    <div className="shadow-md border border-gray-200 bg-gray-50">
      <div className="min-h-80 mx-20 flex lg:flex-row flex-col justify-center py-10 lg:py-0">
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl">Karthik JT</h1>
          <p className="text-md text-blue-700">FULL STACK DEVELOPER</p>
          <p className="pt-4 lg:w-1/2 text-md">
            I build scalable web apps and enjoy turning ideas into real-world
            solutions{" "}
          </p>
          <div className="flex gap-x-5 pt-5">
            <FaLinkedin className="size-10" />
            <FaGithub className="size-10" />
            <MdEmail className="size-10" />
          </div>
        </div>
        <div className="lg:flex hidden lg:flex-row flex-col gap-x-50">
          <div className="flex flex-col justify-center">
            <FooterLinkList
              heading="NAVIGATION"
              h1="Projects"
              h2="Education"
              h3="Certifications"
              h4="Canvas"
            />
          </div>
          <div className="flex flex-col justify-center">
            <FooterLinkList
              heading="CONTACT"
              h1="Karthikjt@gmail.com"
              h2="+91 9876543234"
              h3="Bengaluru, India"
              h4=""
            />
          </div>
          </div>
        </div>
      </div>
  );
};

export default Footer;
