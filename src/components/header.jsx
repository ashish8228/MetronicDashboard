import React from 'react';
import avatrImg from "/images/avatar.png";
import { useState } from 'react';

const Header = () => {
    const navlinks = [
        { text: 'Home', href: '/' },
        { text: 'Profiles', href: '/' },
        { text: 'My Account', href: '/' },
        { text: 'Network', href: '/' },
        { text: 'Store', href: '/' },
        { text: 'Authentication', href: '/' },
        { text: 'Help', href: '/' },
    ]
    const [clickedavt, setClickedavt] = useState(false);

    function avatarClick() {
        setClickedavt(prev => !prev);
        console.log(clickedavt)
    }
    return (
        <header className='fixed top-0 left-0 right-0'>
            <ul className='flex flex-col lg:flex-row gap-5 lg:gap-7.5'>
                {navlinks.map((link) => (
                    <li key={link.text}>
                        <a href={link.href} className='text-gray-700 hover:text-blue-500 '>
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>

            <div className="flex items-center gap-2.5">
                <button className="group kt-btn kt-btn-ghost kt-btn-icon size-9 rounded-full hover:bg-primary/10 hover:[&_i]:text-primary" data-kt-modal-toggle="#search_modal">
                    <i className="ki-filled ki-magnifier text-lg group-hover:text-primary"></i>
                </button>

                <button className="kt-btn kt-btn-ghost kt-btn-icon size-9 rounded-full hover:bg-primary/10 hover:[&_i]:text-primary" data-kt-drawer-toggle="#notifications_drawer">
                    <i className="ki-filled ki-notification-status text-lg"></i>
                </button>

                <button className="kt-btn kt-btn-ghost kt-btn-icon size-9 rounded-full hover:bg-primary/10 hover:[&_i]:text-primary" data-kt-drawer-toggle="#chat_drawer">
                    <i className="ki-filled ki-messages text-lg"></i>
                </button>

                <div data-kt-dropdown="true" data-kt-dropdown-offset="10px, 10px" data-kt-dropdown-offset-rtl="-10px, 10px" data-kt-dropdown-placement="bottom-end" data-kt-dropdown-placement-rtl="bottom-start">
                    <button className="kt-btn kt-btn-ghost kt-btn-icon size-9 rounded-full hover:bg-primary/10 hover:[&_i]:text-primary kt-dropdown-open:bg-primary/10 kt-dropdown-open:[&_i]:text-primary" data-kt-dropdown-toggle="true">
                        <i className="ki-filled ki-element-11 text-lg"></i>
                    </button>

                    <div className="kt-dropdown-menu p-0 w-screen max-w-[320px]" data-kt-dropdown-menu="true">
                        <div className="flex items-center justify-between gap-2.5 text-xs text-secondary-foreground font-medium px-5 py-3 border-b border-b-border">
                            <span>Apps</span>
                            <span>Enabled</span>
                        </div>

                        <div className="flex flex-col kt-scrollable-y-auto max-h-[400px] divide-y divide-border">
                        </div>

                        <div className="grid p-5 border-t border-t-border">
                            <a className="kt-btn kt-btn-outline justify-center" href="/metronic/tailwind/demo1/account/integrations">
                                Go to Apps
                            </a>
                        </div>
                    </div>
                </div>

                <div className="shrink-0" data-kt-dropdown="true" data-kt-dropdown-offset="10px, 10px" data-kt-dropdown-offset-rtl="-20px, 10px" data-kt-dropdown-placement="bottom-end" data-kt-dropdown-placement-rtl="bottom-start" data-kt-dropdown-trigger="click">
                    <div className="cursor-pointer shrink-0" data-kt-dropdown-toggle="true">
                        <img
                            className="size-9 rounded-full border-2 border-green-500"
                            src={avatrImg}
                            onClick={avatarClick}
                        />
                    </div>

                    {clickedavt && (
                        <div className="kt-dropdown-menu w-[250px]" data-kt-dropdown-menu="true">
                            <div className="flex items-center justify-between px-2.5 py-1.5 gap-1.5">
                                <div className="flex items-center gap-2">
                                    <img className="size-9 rounded-full border-2 border-green-500" src={avatrImg} />
                                    <div className="flex flex-col gap-1.5">
                                        <span className="text-sm text-foreground font-semibold">Cody Fisher</span>
                                        <a className="text-xs text-secondary-foreground hover:text-primary font-medium" href="#">
                                            c.fisher@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <span className="kt-badge kt-badge-sm kt-badge-primary kt-badge-outline">Pro</span>
                            </div>

                            <div className="px-2.5 pt-1.5 mb-2.5 flex flex-col gap-3.5">
                                <div className="flex items-center gap-2 justify-between">
                                    <span className="flex items-center gap-2">
                                        <i className="ki-filled ki-moon text-base text-muted-foreground"></i>
                                        <span className="font-medium text-2sm">Dark Mode</span>
                                    </span>
                                    <input className="kt-switch" type="checkbox" />
                                </div>

                                <a className="kt-btn kt-btn-outline justify-center w-full" href="#">
                                    Log out
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header;