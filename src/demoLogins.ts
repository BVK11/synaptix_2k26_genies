export type DemoAccount = {
  label: string
  email: string
  password: string
  educationLevel: 'TENTH' | 'INTER' | 'BTECH' | 'GRADUATE' | 'JOB_SEEKER'
}

export const DEMO_LOGINS: DemoAccount[] = [
  {
    label: '10th Student – Stream Explorer',
    email: 'demo10th@careerverse.app',
    password: 'Password10!',
    educationLevel: 'TENTH',
  },
  {
    label: 'Intermediate – JEE/NEET Planner',
    email: 'demointer@careerverse.app',
    password: 'Password10!',
    educationLevel: 'INTER',
  },
  {
    label: 'BTech – Software Engineer Track',
    email: 'demobtech@careerverse.app',
    password: 'Password10!',
    educationLevel: 'BTECH',
  },
  {
    label: 'Graduate – UPSC / MBA Planner',
    email: 'demograd@careerverse.app',
    password: 'Password10!',
    educationLevel: 'GRADUATE',
  },
  {
    label: 'Job Seeker – IT Switch',
    email: 'demojob@careerverse.app',
    password: 'Password10!',
    educationLevel: 'JOB_SEEKER',
  },
]

