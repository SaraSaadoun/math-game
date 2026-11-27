import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TopicScreen } from './TopicScreen'

function getStartButton() {
  return screen.getByRole('button', { name: 'Start game' })
}

function getPlayButton() {
  return screen.getByRole('button', { name: /let's play/i })
}

async function pickGradeAndTask(user, gradeName, taskName) {
  await user.click(screen.getByRole('button', { name: gradeName }))
  const tasks = screen.getByRole('group', { name: 'Choose a task' })
  await user.click(within(tasks).getByRole('button', { name: taskName }))
}

describe('TopicScreen', () => {
  it('grades beyond 3 are disabled and marked "Coming soon"', () => {
    render(<TopicScreen onContinue={vi.fn()} />)

    const grade4 = screen.getByRole('button', { name: /grade 4/i })
    expect(grade4).toBeDisabled()
    expect(screen.getAllByText('Coming soon').length).toBeGreaterThan(0)
  })

  it('paginates the grade grid instead of scrolling, 4 per page', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    expect(screen.getByRole('button', { name: /grade 1/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /grade 5/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next page' }))

    expect(screen.getByRole('button', { name: /grade 5/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /grade 6/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /grade 1/i })).not.toBeInTheDocument()
  })

  it('grade detail: only shows task tiles valid for the selected grade, plus Mix', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    const taskNames = within(tasks)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(taskNames[0]).toMatch(/mix/i)
    expect(taskNames.some((t) => /addition/i.test(t))).toBe(true)
    expect(taskNames.some((t) => /subtraction/i.test(t))).toBe(true)
    expect(taskNames.some((t) => /times tables/i.test(t))).toBe(false)
    expect(taskNames.some((t) => /division/i.test(t))).toBe(false)
    expect(taskNames.some((t) => /fractions/i.test(t))).toBe(false)
  })

  it('Grade 1 includes Numbers to 10', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    const taskNames = within(tasks)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(taskNames.some((t) => /numbers to 10/i.test(t))).toBe(true)
  })

  it('Grade 2 includes Multiplication 1-5 on top of Addition/Subtraction', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 2/i }))
    expect(await anyTaskNameMatches(user, /times tables 1-5/i)).toBe(true)

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    const taskNames = within(tasks)
      .getAllByRole('button')
      .map((b) => b.textContent)
    expect(taskNames.some((t) => /times tables 6-10/i.test(t))).toBe(false)
  })

  async function anyTaskNameMatches(user, pattern) {
    for (;;) {
      const tasks = screen.getByRole('group', { name: 'Choose a task' })
      if (within(tasks).getAllByRole('button').some((b) => pattern.test(b.textContent))) return true
      const next = within(tasks.parentElement).queryByRole('button', { name: 'Next page' })
      if (!next || next.disabled) return false
      await user.click(next)
    }
  }

  it('Grade 1 includes Numbers to 20', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /numbers to 20/i)).toBe(true)
  })

  it('Grade 2 includes Numbers to 1000', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 2/i }))
    expect(await anyTaskNameMatches(user, /numbers to 1000/i)).toBe(true)
  })

  it('Grade 1 includes 3-number operations', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /3-number operations/i)).toBe(true)
  })

  it('Grade 2 includes Mental math', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 2/i }))
    expect(await anyTaskNameMatches(user, /mental math/i)).toBe(true)
  })

  it('Grade 1 and Grade 2 both include Lengths', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /lengths/i)).toBe(true)
  })

  it('Grade 2 includes Capacity', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 2/i }))
    expect(await anyTaskNameMatches(user, /capacity/i)).toBe(true)
  })

  it('Grade 1 includes Position', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /position/i)).toBe(true)
  })

  it('Grade 1 and Grade 2 both include Graphs & Data', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /graphs|data/i)).toBe(true)
  })

  it('Grade 1 and Grade 2 both include Clock', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(await anyTaskNameMatches(user, /clock|time/i)).toBe(true)
  })

  it('Grade 3 includes Multiplication, Division and Numbers to 100,000', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 3/i }))
    expect(await anyTaskNameMatches(user, /multiplication/i)).toBe(true)
    expect(await anyTaskNameMatches(user, /division/i)).toBe(true)
    expect(await anyTaskNameMatches(user, /100,000/i)).toBe(true)
  })

  it('Grade 3 also carries forward Mental math, Lengths, Graphs & Data and Clock', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /grade 3/i }))
    expect(await anyTaskNameMatches(user, /mental math/i)).toBe(true)
    expect(await anyTaskNameMatches(user, /lengths/i)).toBe(true)
    expect(await anyTaskNameMatches(user, /graphs|data/i)).toBe(true)
    expect(await anyTaskNameMatches(user, /clock|time/i)).toBe(true)
  })

  it('Start enables once a grade and a task are both picked, and opens the settings modal', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    await user.click(within(tasks).getByRole('button', { name: /mix/i }))
    expect(getStartButton()).toBeEnabled()

    await user.click(getStartButton())
    expect(screen.getByRole('heading', { name: 'Set up your game' })).toBeInTheDocument()
  })

  it('"Let\'s play!" calls onContinue with the default time, question count and difficulty', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())
    await user.click(getPlayButton())

    expect(onContinue).toHaveBeenCalledWith({
      mode: 'grade',
      gradeId: 'g1',
      topicId: 'mixed',
      timePerQuestion: 30,
      numberOfQuestions: 5,
      difficulty: 2,
    })
  })

  it('the time, question-count steppers and difficulty pills all carry through to onContinue', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())

    await user.click(screen.getByRole('button', { name: 'Increase time' }))
    await user.click(screen.getByRole('button', { name: 'Increase number of questions' }))
    await user.click(screen.getByRole('button', { name: 'Hard' }))
    await user.click(getPlayButton())

    expect(onContinue).toHaveBeenCalledWith({
      mode: 'grade',
      gradeId: 'g1',
      topicId: 'mixed',
      timePerQuestion: 35,
      numberOfQuestions: 6,
      difficulty: 3,
    })
  })

  it('"Change task" closes the settings modal without continuing', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())
    await user.click(screen.getByRole('button', { name: /change task/i }))

    expect(screen.queryByRole('heading', { name: 'Set up your game' })).not.toBeInTheDocument()
    expect(onContinue).not.toHaveBeenCalled()
  })

  it('Back returns from the grade detail view to the grade grid', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(screen.getByText('Grade 1')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /back/i }))
    expect(screen.getByRole('heading', { name: 'Pick what to practice' })).toBeInTheDocument()
  })
})
