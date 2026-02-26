import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#F0312F] text-white py-10 px-4 sm:px-6 md:px-10 lg:px-20 font-inter -mb-10 mt-auto min-w-0 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between gap-10 max-w-7xl mx-auto min-w-0">
                <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-5">Enabled.</h1>
                    <p className="text-sm">
                        +62857-7873-7390 <span className="block mt-1">(Founder - Tia)</span>
                    </p>
                    <p className="mt-4 text-sm">
                        +62877-8462-9666 <span className="block mt-1">(Co-Founder - Via)</span>
                    </p>
                </div>
                <div className="min-w-0">
                    <h2 className="font-semibold mb-5">Impact Outcomes</h2>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm min-w-0">
                        <ul className="space-y-2 min-w-0">
                            <li className="min-w-0 break-words">
                                <Link href="/donation-distribution" className="underline hover:text-gray-200 transition-colors break-words">
                                    Donation Distribution
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/online-support-group" className="underline hover:text-gray-200 transition-colors break-words">
                                    Online Support Group
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/online-webinar-sessions" className="underline hover:text-gray-200 transition-colors break-words">
                                    Online Webinar Sessions
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/patient-consultation-support" className="underline hover:text-gray-200 transition-colors break-words">
                                    Patient Consultation Support
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/patient-journey-documentary" className="underline hover:text-gray-200 transition-colors break-words">
                                    Patient Journey Documentary
                                </Link>
                            </li>
                        </ul>
                        <ul className="space-y-2 min-w-0">
                            <li className="min-w-0 break-words">
                                <Link href="/pediatric-tracheostomy-care-booklet" className="underline hover:text-gray-200 transition-colors break-words">
                                    Pediatric Tracheostomy Care Booklet
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/pro-bono-consulting-project" className="underline hover:text-gray-200 transition-colors break-words">
                                    Pro Bono Consulting Project
                                </Link>
                            </li>
                            <li className="min-w-0 break-words">
                                <Link href="/research" className="underline hover:text-gray-200 transition-colors break-words">
                                    Research
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="flex items-center justify-center shrink-0">
                    <a
                        href="https://wa.me/6287784629666"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-red-600 px-5 py-2 rounded-full font-medium hover:bg-red-500 hover:text-white transition inline-block text-center"
                    >
                        Get In Touch
                    </a>
                </div>
            </div>
        </footer>
    );
}
