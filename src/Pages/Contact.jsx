import React, { useState } from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'
import { Form, Input } from 'antd'
import PhoneNumberInput from "react-phone-number-input"
import flags from 'react-phone-number-input/flags';
import { CountryDropdown, RegionDropdown } from 'react-country-region-selector';
import TextArea from 'antd/es/input/TextArea';
import { SlLocationPin } from 'react-icons/sl';
import { FaPhoneAlt, FaRegClock } from 'react-icons/fa';
import { MdOutlineMail } from 'react-icons/md';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const [contactForm] = Form.useForm();
  const [country, setCountry] = useState('Nigeria')
  const SITEKEY = import.meta.env.VITE_CAPTCHA_SITE_KEY;
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  


  const handleSubmit = (values) => {
    if(!user) {
      toast.error("You need an account to be able to send a message")
      navigate("/login")
    }else {
      console.log('Form values:', values)
      toast.success("Message sent successfully!")

    }
  }


  return (
    <div className="grid grid-cols-1 gap-8 mb-5">

      <div className="relative bg-cover bg-center h-[45vh] md:h-[55vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.contact_background})` }}>
        <div className="absolute inset-0 bg-black/40">
          <div className="text-center mt-40 md:mt-30">
            <h1 className="font-mono text-lg md:text-5xl">Let's Grow Together</h1>
            <p className="font-mono text-lg md:text-[28px]">Wherever you are, reach out, and we'll help you plant new beginnings.</p>
          </div>
        </div>
      </div>


      <div className="container mx-auto flex flex-col-reverse md:flex-row justify-center gap-6">


        <aside className="flex-1">
          <Form
            form={contactForm}
            layout='vertical'
            onFinish={handleSubmit}
            initialValues={{
              country: 'Nigeria',
            }}
          >
            <Form.Item name={"fullname"} label="Full Name" rules={[{ required: true, message: 'Full Name is required' }]}>
              <Input placeholder='Mr. Izzy' />
            </Form.Item>

            <Form.Item name={"email"} label="Email Address" rules={[{ required: true, message: 'Email is required' }, { type: "email", message: "Enter a valid email address" }]}>
              <Input type='email' placeholder='izzy@examplemail.com' />
            </Form.Item>
            <Form.Item name={"phone"} label="Phone Number"
              children={
                <PhoneNumberInput
                  placeholder="Enter Phone Number"
                  defaultCountry="NG"
                  onChange={value => contactForm.setFieldsValue({ phone: value })}
                  international
                  countryCallingCodeEditable={false}
                  flags={flags}
                  className="w-full border border-slate-200 rounded-md"
                />
              } />




            <Form.Item name={"country"} label={"Country"} rules={[{ required: true, message: "Country is required" }]}
              children={
                <CountryDropdown
                  country={country}
                  value={country}
                  onChange={value => {
                    contactForm.setFieldValue("country", value)
                    setCountry(value)
                  }}
                  className="w-full py-1 px-4 border border-slate-200 rounded-md"
                />
              }
            />
            <Form.Item
              name={"region"} label={"Region/State"} rules={[{ required: true, message: "Region is required" }]}
              children={
                <RegionDropdown
                  country={country}
                  onChange={value => contactForm.setFieldValue("region", value)}
                  className="w-full py-1 px-4 border border-slate-200 rounded-md"
                />
              }
            />
            <Form.Item name={"message"} label="Write to us" rules={[{ required: true, message: 'Message is required' }]}>
              <TextArea placeholder='Write your message here...' rows={5} />
            </Form.Item>
            <div className=""></div>
            <div className="g-recaptcha -translate-y-2" data-sitekey={SITEKEY}></div>

            <button type="submit" className="flex items-center gap-2 cursor-pointer px-6 py-2 rounded-lg bg-green-800 hover:bg-green-700 duration-300 ease-in-out text-white font-bold w-max">Send message</button>


          </Form>
        </aside>


        <aside className="flex-1 space-y-4">
          <h3 className="text-xl md:text-2xl text-primary font-semibold text-center">Where To Find Us</h3>
          <div className="relative h-40 md:h-60 rounded-md bg-white overflow-hidden">
            <iframe
              src={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7879.827261007912!2d7.477310977709958!3d9.071633000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0a5480a88261%3A0x4d7a24d22cfdabd7!2sNIIT%20Abuja!5e0!3m2!1sen!2sng!4v1756399727628!5m2!1sen!2sng"}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy='no-referrer-when-downgrade'
            />
          </div>


          <div className="flex flex-row place-items-center gap-5">
            <figure className="bg-green-800 rounded-full p-2 text-white hover:bg-green-600 duration-300 ease-in-out">
              <a href="https://maps.app.goo.gl/Sm3eiXXxB44GTfHS7" target='_blank' rel='noreferrer'>
                <SlLocationPin className="text-[17px]" />
              </a>
            </figure>
            <a href="https://maps.app.goo.gl/Sm3eiXXxB44GTfHS7" target='_blank' rel='noreferrer'>
              <div className="flex flex-col">
                <h1 className="font-semibold md:text-[16px] hover:text-green-800">Address</h1>
                <p className="font-sans text-[13px] text-gray-700 font-medium">8, Sirakoro Str., Off Blantyre Crescent, <br /> Wuse 2, FCT-Abuja, Nigeria.</p>
              </div>
            </a>

          </div>



          <div className="flex flex-row place-items-center gap-5">
            <figure className="bg-green-800 rounded-full p-2 text-white hover:bg-green-600 duration-300 ease-in-out">
              <FaRegClock className="text-[17px]" />
            </figure>
            <div className="flex flex-col">
              <h1 className="font-semibold md:text-[16px] hover:text-green-800">Shop Hours</h1>
              <p className="text-[13px] text-gray-700 font-medium">Monday - Friday: 8:30AM - 4:00PM</p>
              <p className="text-[13px] text-gray-700 font-medium">Saturday: 10:00AM - 2:00PM</p>
              <p className="text-[13px] text-gray-700 font-medium">Sunday: CLOSED</p>
            </div>
          </div>

          <div className="flex flex-row place-items-center gap-5">
            <figure className="bg-green-800 rounded-full p-2 text-white hover:bg-green-600 duration-300 ease-in-out">
              <a href="tel:+2349012558841">
                <FaPhoneAlt className="text-[17px]" />
              </a>
            </figure>
            <a href="tel:+2349012558841">
              <div className="flex flex-col">
                <h1 className="font-semibold md:text-[16px] hover:text-green-800">Call Us</h1>
                <p className="font-sans text-[14px] text-gray-700 font-medium">090 1255 8841</p>
              </div>
            </a>

          </div>



          <div className="flex flex-row place-items-center gap-5">
            <a className="bg-green-800 rounded-full p-2 text-white hover:bg-green-600 duration-300 ease-in-out" href='mailto:alokoisraelnda@gmail.com'>
              <MdOutlineMail className="text-[17px]" />
            </a>
            <div className="flex flex-col">
              <a href="mailto:alokoisraelnda@gmail.com">
                <h1 className="font-semibold md:text-[16px] hover:text-green-800">Email</h1>
                <p className="font-sans text-[14px] text-gray-700 font-medium">alokoisraelnda@gmail.com</p>
              </a>
            </div>
          </div>




        </aside>


      </div>






    </div>
  )
}
