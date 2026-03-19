 
import { strings } from '../../strings'

const AboutSection = () => {
	return (
		<section id='about' className='about '>
			<div className='container py-5'>
				<div className='section-title'>
					<h2>My Story</h2>
				</div>
				<div className=' col-md-8 mx-auto '>
					<p className='lead fs-4' style={{ color: '#888888' }}>
						{strings.full_name} is a self-taught developer. He started coding in
						2018. Once he learned JavaScript He fell in love with Coding. He's
						been coding almost every day since then. So far he has built many
						projects for practice. You can see a few of them here.
					</p>
					{/* <p>
    <a href='#' className='btn btn-secondary my-2'>
      Main call to action
    </a>
  </p> */}
				</div>
			</div>
		</section>
	)
}

export default AboutSection
