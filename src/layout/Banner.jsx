import Button from '../components/Button';
import Container from '../components/Container'
import Flex from '../components/Flex'
import { GoDotFill } from "react-icons/go";
import { FaArrowRight } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";
import { FiMail } from "react-icons/fi";
import Image from '../components/Image';
import img1 from '../assets/img1.png'

const Banner = () => {
  return (
    <>
    
      <div className={'bg-[#0A0F1C] p-27.5 h-screen'}>

        <Container>

          <Flex>

             <div className={'w-[50%]'}> 
            <p className='text-[#22C55E] text-[14px] font-medium flex items-center pl-2'>
              <GoDotFill />
              Available for freelance & full-time roles</p>
            <h1 className={'text-white text-[68px] font-bold leading-[108%] '}>Hi, I'm Al-Amin.
            I build full-stack<br></br>
            <span className={'text-[#22C55E]'}>MERN</span> web apps.</h1>

            <p className={'text-[#94A3B8] text-[19px] font-normal mt-7'}>Full-Stack Developer crafting fast, scalable and beautiful products<br></br> with MongoDB, Express.js, React & Node.js — from pixel-perfect<br></br> UI to secure REST/GraphQL APIs and cloud deployment.</p>

             <div className={'mt-7 flex gap-5'}> 

                <button className={'py-2.5 px-5 bg-[#22C55E] flex items-center gap-2 rounded-[10px]'}>
                  View My Work
                  <FaArrowRight />
                </button>
                  <button className={'text-white py-2.5 px-5 bg-[#243049] flex items-center gap-2 rounded-[10px]'}>
                  Let's Talk
                  <FaArrowRight />
                </button>
          
            </div>

            <div className="text-white flex items-center mt-7.5 gap-3">
              <p className={'text-[#94A3B8] text-[14px] font-normal'}>Find me on</p>
              <FaGithub className={'rounded-[10px] border border-[#243049] text-5xl px-3 py-3'}/>
              <LuLinkedin className={'rounded-[10px] border border-[#243049] text-5xl px-3 py-3'}/>
              <RxCross2 className={'rounded-[10px] border border-[#243049] text-5xl px-3 py-3'}/>
              <FiMail className={'rounded-[10px] border border-[#243049] text-5xl px-3 py-3'}/>

            </div>

            </div>

            

            <div className={'w-[50%]'}>
              
              <Image imgSrc={img1}/>

            </div>
             



          </Flex>




        </Container>

        

      </div>
    
    </>
  )
}

export default Banner