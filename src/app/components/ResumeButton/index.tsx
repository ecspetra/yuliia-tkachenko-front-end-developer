import Button from '@/app/components/Button'
import { RESUME_FILE_NAME, RESUME_LINK } from '@/constants/links'
import { faCircleArrowDown } from '@fortawesome/free-solid-svg-icons'

const ResumeButton = () => (
	<Button
		href={RESUME_LINK}
		download={RESUME_FILE_NAME}
		icon={faCircleArrowDown}
	>
		Download Resume
	</Button>
)

export default ResumeButton
