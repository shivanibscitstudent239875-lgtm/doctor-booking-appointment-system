import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
// Library imports
import { jsPDF } from "jsPDF"
import autoTable from "jspdf-autotable"

const MyAppointments = () => {

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date
    const slotDateFormat = (slotDate) => {
        try {
            const dateArray = slotDate.split('_')
            return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
        } catch (e) {
            return slotDate
        }
    }

    // Getting User Appointments Data
    const getUserAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            setAppointments(data.appointments.reverse())
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Function to cancel appointment
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })
            if (data.success) {
                toast.success(data.message)
                getUserAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Mock Payment Function
    const handleMockPayment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/mock-payment', { appointmentId }, { headers: { token } })
            if (data.success) {
                toast.success("Payment Successful (Demo Mode)")
                getUserAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error("Payment failed.")
        }
    }

    // --- ADVANCED PRESCRIPTION GENERATION LOGIC ---
    const downloadPrescription = (item) => {
        try {
            const doc = new jsPDF();
            
            const pName = item?.userData?.name || "Patient";
            const dName = item?.docData?.name || "Doctor";
            const dSpec = item?.docData?.speciality || "Specialist";
            const sDate = item?.slotDate ? slotDateFormat(item.slotDate) : "N/A";

            // 1. Header Section
            doc.setFillColor(40, 44, 157); 
            doc.rect(0, 0, 210, 40, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(26);
            doc.setFont("helvetica", "bold");
            doc.text("PRESCRIPTIA HEALTHCARE", 20, 22);
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text("Your Health, Our Priority | Digital Prescription Service", 20, 32);

            // 2. Watermark
            doc.setTextColor(240, 240, 240);
            doc.setFontSize(60);
            doc.text("VERIFIED REPORT", 30, 150, { angle: 45 });

            // 3. Patient & Doctor Info
            doc.setTextColor(50, 50, 50);
            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.text("PATIENT DETAILS", 20, 55);
            doc.line(20, 57, 80, 57);
            
            doc.setFont("helvetica", "normal");
            doc.text(`Name: ${pName}`, 20, 65);
            doc.text(`Date: ${sDate}`, 20, 72);

            doc.setFont("helvetica", "bold");
            doc.text("DOCTOR DETAILS", 120, 55);
            doc.line(120, 57, 180, 57);
            doc.setFont("helvetica", "normal");
            doc.text(`Dr. ${dName}`, 120, 65);
            doc.text(`Specialization: ${dSpec}`, 120, 72);

            // 4. Medicine Table
            autoTable(doc, {
                startY: 90,
                head: [['#', 'Medicine Name', 'Dosage', 'Duration']],
                body: [
                    ["1", "Paracetamol 500mg", "1-0-1 (After Meals)", "5 Days"],
                    ["2", "Amoxicillin 250mg", "0-0-1 (Night)", "3 Days"],
                    ["3", "Multivitamin Syrup", "5ml (Morning)", "10 Days"]
                ],
                theme: 'striped',
                headStyles: { fillColor: [40, 44, 157] }
            });

            // 5. Footer (Clinic Details & Contact)
            const pageHeight = doc.internal.pageSize.height;
            doc.setDrawColor(200, 200, 200);
            doc.line(20, pageHeight - 35, 190, pageHeight - 35);

            doc.setTextColor(100, 100, 100);
            doc.setFontSize(10);
            doc.setFont("helvetica", "bold");
            doc.text("Clinic Address:", 20, pageHeight - 25);
            doc.setFont("helvetica", "normal");
            doc.text("123, Medical Square, SIMT Road, Patna, Bihar - 800001", 20, pageHeight - 20);

            doc.setFont("helvetica", "bold");
            doc.text("Contact Us:", 140, pageHeight - 25);
            doc.setFont("helvetica", "normal");
            doc.text("Phone: +91 7000-000-000", 140, pageHeight - 20);
            doc.text("Email: support@prescriptia.com", 140, pageHeight - 15);

            // System Generated Tag
            doc.setFontSize(8);
            doc.text("This is a computer-generated prescription.", 105, pageHeight - 5, { align: "center" });

            // Save the PDF
            doc.save(`Prescription_${pName}.pdf`);
            toast.success("Prescription Downloaded Successfully!");

        } catch (error) {
            console.error("PDF ERROR:", error);
            toast.error("Failed to generate PDF.");
        }
    };

    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    return (
        <div>
            <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>My appointments</p>
            <div className=''>
                {appointments.map((item, index) => (
                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'>
                        <div>
                            <img className='w-36 bg-[#EAEFFF]' src={item.docData?.image} alt="" />
                        </div>
                        <div className='flex-1 text-sm text-[#5E5E5E]'>
                            <p className='text-[#262626] text-base font-semibold'>{item.docData?.name}</p>
                            <p>{item.docData?.speciality}</p>
                            <p className='text-[#464646] font-medium mt-1'>Address:</p>
                            <p className=''>{item.docData?.address?.line1}</p>
                            <p className=''>{item.docData?.address?.line2}</p>
                            <p className=' mt-1'><span className='text-sm text-[#3C3C3C] font-medium'>Date & Time:</span> {slotDateFormat(item.slotDate)} |  {item.slotTime}</p>
                        </div>
                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>
                            
                            {/* Payment Logic */}
                            {!item.cancelled && !item.payment && !item.isCompleted && (
                                <button onClick={() => handleMockPayment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-2'>
                                    <img className='max-w-16' src={assets.razorpay_logo} alt="" />
                                    <span>Pay (Demo)</span>
                                </button>
                            )}

                            {!item.cancelled && item.payment && !item.isCompleted && (
                                <button className='sm:min-w-48 py-2 border rounded text-[#696969] bg-[#EAEFFF] font-medium'>Paid</button>
                            )}

                            {/* Download Button - Visible if Paid or Completed */}
                            {(item.isCompleted || item.payment) && !item.cancelled && (
                                <button 
                                    onClick={() => downloadPrescription(item)}
                                    className='sm:min-w-48 py-2 border border-blue-500 rounded text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300 font-medium'
                                >
                                    Download Prescription
                                </button>
                            )}

                            {item.isCompleted && (
                                <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Completed</button>
                            )}

                            {!item.cancelled && !item.isCompleted && (
                                <button onClick={() => cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel appointment</button>
                            )}
                            
                            {item.cancelled && !item.isCompleted && (
                                <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment cancelled</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppointments