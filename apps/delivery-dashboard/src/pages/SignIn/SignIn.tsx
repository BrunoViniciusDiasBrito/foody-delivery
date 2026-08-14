import { LoginForm } from '@/features/auth'
import { Divider, HeaderGroup } from '@/shared/ui'

export const SignIn = () => {
  return (
    <main className="bg-background text-on-background font-body-md min-h-screen flex antialiased w-full">
      <div className="hidden lg:flex lg:w-[60%] relative bg-surface-container-low overflow-hidden items-center justify-center">

        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-linear-to-br from-surface-container-high to-surface-container-low opacity-50"></div>

          <svg className="absolute inset-0 w-full h-full text-outline-variant/30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="0.5"></path>
              </pattern>
            </defs>
            <rect fill="url(#grid)" height="100%" width="100%"></rect>
            <circle className="animate-pulse" cx="20%" cy="30%" fill="#FF5A5F" r="4"></circle>
            <circle className="animate-pulse" cx="80%" cy="70%" fill="#0060a9" r="6" style={{ animationDelay: "1s" }}></circle>
            <circle cx="50%" cy="50%" fill="#b52330" r="3"></circle>
            <path className="opacity-50" d="M 20% 30% L 50% 50% L 80% 70%" fill="none" stroke="#FF5A5F" stroke-dasharray="4" stroke-width="1"></path>
          </svg>
        </div>
        <div className="z-10 text-center max-w-md px-gutter">
          <h2 className="font-display-lg text-display-lg text-on-surface mb-6">Foody Delivery</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Intelligent dispatching for the modern supply chain. Track, manage, and deliver with precision.</p>
        </div>
      </div>

      <div className="w-full flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-surface-lowest lg:w-[40%]">
        <div className="w-full max-w-105 bg-surface-lowest rounded-xl p-8 shadow-[0px_4px_20px_rgba(45,52,70,0.05)] border border-surface-variant">

          <div className="lg:hidden mb-8 text-center">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">Foody Delivery</h1>
          </div>

          <HeaderGroup title='Bem-vindo de volta' subtitle='Entre na sua conta Foody Delivery.' />
          <Divider text='' />
          <LoginForm />
          {/* <!-- Footer --> */}
          {/* <div className="mt-8 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Não possui uma conta? <br></br>
              <a className="font-label-md text-label-md text-primary hover:text-primary-container font-semibold transition-colors" href="#">Registrar-se</a>
            </p>
          </div> */}
        </div >
      </div >
    </main>
  )
}