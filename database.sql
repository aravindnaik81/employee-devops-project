from sqlalchemy.orm import Session

from app import models
from app.schemas import EmployeeCreate, EmployeeUpdate


# =========================================
# CREATE
# =========================================

def create_employee(
    db: Session,
    employee: EmployeeCreate
):
    db_employee = models.Employee(
        name=employee.name,
        age=employee.age,
        email=employee.email,
        department=employee.department,
        job_title=employee.job_title
    )

    db.add(db_employee)

    db.commit()

    db.refresh(db_employee)

    return db_employee


# =========================================
# READ ALL
# =========================================

def get_employees(
    db: Session
):
    return (
        db.query(models.Employee)
        .order_by(models.Employee.id)
        .all()
    )


# =========================================
# READ ONE
# =========================================

def get_employee(
    db: Session,
    employee_id: int
):
    return (
        db.query(models.Employee)
        .filter(models.Employee.id == employee_id)
        .first()
    )


# =========================================
# UPDATE
# =========================================

def update_employee(
    db: Session,
    employee_id: int,
    employee: EmployeeUpdate
):
    db_employee = get_employee(
        db,
        employee_id
    )

    if db_employee is None:
        return None

    db_employee.name = employee.name
    db_employee.age = employee.age
    db_employee.email = employee.email
    db_employee.department = employee.department
    db_employee.job_title = employee.job_title

    db.commit()

    db.refresh(db_employee)

    return db_employee


# =========================================
# DELETE
# =========================================

def delete_employee(
    db: Session,
    employee_id: int
):
    db_employee = get_employee(
        db,
        employee_id
    )

    if db_employee is None:
        return None

    db.delete(db_employee)

    db.commit()

    return db_employee