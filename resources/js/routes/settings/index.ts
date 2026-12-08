import preferences from './preferences'
import company from './company'
const settings = {
    preferences: Object.assign(preferences, preferences),
company: Object.assign(company, company),
}

export default settings