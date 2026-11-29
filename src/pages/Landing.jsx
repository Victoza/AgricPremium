import React from 'react'

const Landing = () => {
  return (
    <section className='py-24 bg-green-300'>
        <main className='px-6 md:px-8 lg:px-12'>
            <h1 className='text-4xl'>S.O.A.R SUMMIT 2.0.</h1>
            <form action="">
                <div>
                    <label htmlFor="first-name">First Name</label>
                    <input type="text" id='first-name' placeholder='Enter your first name'/>
                </div>
                <div>
                    <label htmlFor="last-name">Last Name</label>
                    <input type="text" id='last-name' placeholder='Enter your last name'/>
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' placeholder='Enter your email'/>
                </div>
                <div>
                    <label htmlFor="gender">Gender</label>
                    
                    <div>
                        <label htmlFor="male">Male</label>
                        <input type="radio" value="male" id='gender' />
                    </div>
                        
                    <label htmlFor="female">Female</label>
                        <input type="radio" value="female" id='gender' />
                </div>
                <div>
                    <label htmlFor="">Which skill will you like to learn</label>
                    <div>
                        <input type="radio" value='AI and Automation'/>
                        <input type="radio" value='Content Creation'/>
                        <input type="radio" value='Home Essentials'/>
                        <input type="radio" value='Tie & Dye'/>
                    </div>

                    <div>
    <fieldset>
        <legend>Which skill would you like to learn?</legend>

        <div>
            <input 
                type="radio" 
                name="skill" 
                value="AI & Automation" 
                id="ai-automation" 
            />
            <label htmlFor="ai-automation">AI & Automation</label>
        </div>

        <div>
            <input 
                type="radio" 
                name="skill" 
                value="Content Creation" 
                id="content-creation" 
            />
            <label htmlFor="content-creation">Content Creation</label>
        </div>

        <div>
            <input 
                type="radio" 
                name="skill" 
                value="Home Essentials (Soap making)" 
                id="home-essentials" 
            />
            <label htmlFor="home-essentials">Home Essentials (Soap making)</label>
        </div>

        <div>
            <input 
                type="radio" 
                name="skill" 
                value="Tie & Dye" 
                id="tie-dye" 
            />
            <label htmlFor="tie-dye">Tie & Dye</label>
        </div>
    </fieldset>
</div>
                </div>
            </form>
        </main>
        
    </section>
  )
}

export default Landing