from sqlalchemy.orm import Session

from app import models
from app.schemas import EmployeeCreate, EmployeeUpdate


# =========================================
# CREATE EMPLOYEE
# =========================================

def create_employee(
    db: Session,
    employee: EmployeeCreate
):
    db_employee = models.Employee(
        name=employee.name,
        email=employee.email,
        role=employee.role,
        department=employee.department,
        salary=employee.salary
    )

    db.add(db_employee)

    db.commit()

    db.refresh(db_employee)

    return db_employee


# =========================================
# GET ALL EMPLOYEES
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
# GET ONE EMPLOYEE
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
# UPDATE EMPLOYEE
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
    db_employee.email = employee.email
    db_employee.role = employee.role
    db_employee.department = employee.department
    db_employee.salary = employee.salary

    db.commit()

    db.refresh(db_employee)

    return db_employee


# =========================================
# DELETE EMPLOYEE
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