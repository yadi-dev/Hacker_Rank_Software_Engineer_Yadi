# Relative Pay

A company maintains an **`EMPLOYEE`** table that stores information about each of its employees. Your task is to create a query to produce a list containing two columns: the name of the employee with the lower salary and the name of the employee with the higher salary. All eligible employee pair combinations must be included.

## Table Schema
The structure of the **`EMPLOYEE`** table is as follows :
| Column Name | Data Type | Description |
| :--- | :--- | :--- |
| **`ID`** | Integer | Unique employee ID as **primary key** |
| **`NAME`** | String | Employee name |
| **`AGE`** | Integer | Employee age |
| **`ADDRESS`** | String | Employee address |
| **`SALARY`** | Integer | Employee salary |

## Example Data
| ID | NAME | AGE | ADDRESS | SALARY |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Chris | 27 | Paris | 74635 |
| 2 | Sam | 30 | Sydney | 72167 |
| 3 | Pat | 29 | Paris | 75299 |

## Example Output
| Chris Pat |
| Sam Chris |
| Sam Pat |

- **`Chris`** (ID 1) is paired with **`Pat`** because **`Pat`**'s salary (75299) is higher than **`Chris`**'s salary (74635).
- **`Sam`** (ID 2) is paired with **`Chris`** and **`Pat`** because they both have higher salaries. The **`Sam Chris`** pair appears first because **`Chris`**'s salary (74635) is lower than **`Pat`**'s salary (75299).
- **`Pat`** (ID 3) does not appear as a "lesser earner" because no other employee has a higher salary than him in this sample data.