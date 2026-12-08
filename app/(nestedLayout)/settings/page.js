"use client"

import login from '../../assets/login.png'

export default function Settings() {
    return (
        <div className="container">
            <div className="row">
                <div className="section__title page__title">Settings</div>
                <div className="settings__login--wrapper">
                    <img alt="login" src={login.src}></img>
                    <div className='settings__login--text'>Log in to your account to see your details.</div>
                    <button className='btn settings__login--btn'>Login</button>
                </div>
                {/* <div className='setting__content'>
                    <div className='settings__sub--title'>Your Subscription plan</div>
                    <div className='settings__text'>premium-plus</div>
                </div>
                <div className='setting__content'>
                    <div className='settings__sub--title'>Email</div>
                    <div className='settings__text'>hanna@gmail.com</div>
                </div> */}
            </div>
        </div>
    )
}