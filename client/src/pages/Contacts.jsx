import { FaLocationArrow, FaMailBulk, FaMailchimp, FaPhone, FaTelegram } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Contacts = () => {
  return (
    <div>
      <div className="pb-20">
        <Header />
      </div>
      <div className="min-h-screen lg:max-w-full lg:mx-70 max-w-xs mx-auto lg:mt-20 mt-10">
        <div className="flex lg:flex-row flex-col gap-x-20">
          <div className="w-full flex flex-col justify-center items-start gap-y-8">
            <h1 className="lg:text-md text-xs text-blue-500 bg-blue-50 px-4 py-2 rounded-md">
              GET IN TOUCH
            </h1>
            <h1 className="lg:text-7xl text-5xl">Contact Me</h1>
            <p className=" text-start text-lg">
              I'm always open to discussing new oportunities, interesting
              projects, or just having a chat about technology.
            </p>
          </div>
          <div className=" lg:w-full w-70 justify-center flex flex-col items-center lg:gap-y-20 gap-y-10 mt-5 lg:mt-0 animate-spin [animation-duration:6s]">
            <FaPhone className="lg:text-6xl text-3xl " />
            <div className="flex lg:gap-x-20 gap-x-10">
                <FaTelegram className="lg:text-6xl text-3xl " />
                <FaMailBulk className="lg:text-9xl text-7xl " />
            </div>
            <FaLocationArrow className="lg:text-7xl text-4xl " />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contacts;
