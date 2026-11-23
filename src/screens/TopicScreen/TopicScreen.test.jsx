import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TopicScreen } from './TopicScreen'

function getStartButton() {
  return screen.getByRole('button', { name: 'Start game' })
}

describe('TopicScreen', () => {
  it('grades beyond 3 are disabled and marked "Coming soon"', () => {
    render(<TopicScreen onContinue={vi.fn()} />)

    const grade4 = screen.getByRole('button', { name: /grade 4/i })
    expect(grade4).toBeDisabled()
    expect(screen.getAllByText('Coming soon').length).toBeGreaterThan(0)
  })

  it('By Grade: only shows topic chips valid for the selected grade, plus General mix', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    const chips = screen.getByRole('group', { name: 'Choose a task' })
    const chipNames = within(chips)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(chipNames[0]).toMatch(/general mix/i)
    expect(chipNames.some((t) => /addition/i.test(t))).toBe(true)
    expect(chipNames.some((t) => /subtraction/i.test(t))).toBe(true)
    expect(chipNames.some((t) => /times tables/i.test(t))).toBe(false)
    expect(chipNames.some((t) => /division/i.test(t))).toBe(false)
    expect(chipNames.some((t) => /fractions/i.test(t))).toBe(false)
  })

  it('Grade 2 includes Multiplication 1-5 on top of Addition/Subtraction', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 2/i }))

    const chips = screen.getByRole('group', { name: 'Choose a task' })
    const chipNames = within(chips)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(chipNames.some((t) => /times tables 1-5/i.test(t))).toBe(true)
    expect(chipNames.some((t) => /times tables 6-10/i.test(t))).toBe(false)
  })

  it('By Grade: Start enables once a grade and a task chip are both picked, carrying the default timer', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    await user.click(screen.getByRole('button', { name: /general mix/i }))
    expect(getStartButton()).toBeEnabled()

    await user.click(getStartButton())
    expect(onContinue).toHaveBeenCalledWith({ mode: 'grade', gradeId: 'g1', topicId: 'mixed', timePerQuestion: 30 })
  })

  it('the timer stepper adjusts the time passed to onContinue', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    await user.click(screen.getByRole('button', { name: /general mix/i }))
    await user.click(screen.getByRole('button', { name: 'Increase time' }))
    await user.click(getStartButton())

    expect(onContinue).toHaveBeenCalledWith({ mode: 'grade', gradeId: 'g1', topicId: 'mixed', timePerQuestion: 35 })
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
